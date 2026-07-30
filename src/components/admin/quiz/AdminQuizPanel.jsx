import { useEffect, useMemo, useState } from 'react';
import {
    CheckCircle,
    ClipboardCheck,
    Download,
    ExternalLink,
    Plus,
    Trash2,
} from 'lucide-react';
import { useForm } from 'react-hook-form';

import Badge from '../../common/Badge';
import Button from '../../common/Button';
import ConfirmDialog from '../../common/ConfirmDialog';
import DataTable from '../../common/DataTable';
import Input from '../../common/Input';
import Modal from '../../common/Modal';
import Select from '../../common/Select';

import {
    createQuiz,
    deleteQuiz,
    getQuizResults,
    getQuizzes,
} from '../../../api/quizapi';

import { downloadCSVTemplate } from '../../../utils/downloadTemplate';

const QUIZ_RESULTS_TEMPLATE_HEADERS = [
    'studentId',
    'quizId',
    'score',
    'maxScore',
];

const QUIZ_RESULTS_TEMPLATE_ROWS = [
    {
        studentId: 'student-001',
        quizId: 'quiz-001',
        score: 4,
        maxScore: 5,
    },
    {
        studentId: 'student-002',
        quizId: 'quiz-001',
        score: 5,
        maxScore: 5,
    },
];

function getId(item) {
    return item?._id || item?.id || '';
}

function detectQuizPlatform(link = '') {
    const normalizedLink = String(link).toLowerCase();

    if (normalizedLink.includes('kahoot')) {
        return 'Kahoot';
    }

    if (
        normalizedLink.includes('forms.google') ||
        normalizedLink.includes('docs.google.com/forms')
    ) {
        return 'Google Forms';
    }

    return 'External';
}

function formatDeadline(value) {
    if (!value) {
        return '—';
    }

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return '—';
    }

    return date.toLocaleString();
}

function AdminQuizForm({
    lectures,
    quizzes,
    onSubmit,
    onCancel,
}) {
    const assignedSessionIds = useMemo(
        () =>
            new Set(
                quizzes.map(
                    (quiz) =>
                        quiz.sessionId ||
                        quiz.lectureId
                )
            ),
        [quizzes]
    );

    const availableLectures = useMemo(
        () =>
            lectures.filter(
                (lecture) =>
                    !assignedSessionIds.has(getId(lecture))
            ),
        [lectures, assignedSessionIds]
    );

    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: {
            errors,
            isSubmitting,
        },
    } = useForm({
        defaultValues: {
            title: '',
            sessionId: '',
            link: '',
            submissionDeadline: '',
            totalMarks: 5,
            passingMarks: 2.5,
            totaldurationInMins: 30,
        },
    });

    const totalMarks = Number(watch('totalMarks')) || 0;

    const handleFormSubmit = async (data) => {
        await onSubmit({
            title: data.title.trim(),
            sessionId: data.sessionId,
            link: data.link.trim(),
            submissionDeadline: new Date(
                data.submissionDeadline
            ).toISOString(),
            totalMarks: Number(data.totalMarks),
            passingMarks: Number(data.passingMarks),
            totaldurationInMins: Number(
                data.totaldurationInMins
            ),
        });

        reset();
    };

    return (
        <form
            onSubmit={handleSubmit(handleFormSubmit)}
            style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--space-md)',
            }}
        >
            {availableLectures.length === 0 && (
                <div
                    style={{
                        padding: 'var(--space-md)',
                        borderRadius: 'var(--radius-md)',
                        background:
                            'var(--color-surface-secondary)',
                        color:
                            'var(--color-text-secondary)',
                        fontSize: 'var(--text-sm)',
                    }}
                >
                    Every lecture in this batch already has a
                    quiz. Create another lecture before creating
                    another quiz.
                </div>
            )}

            <Input
                label="Quiz Title"
                name="title"
                placeholder="Example: JavaScript Fundamentals"
                required
                error={errors.title?.message}
                {...register('title', {
                    required: 'Quiz title is required',
                    minLength: {
                        value: 3,
                        message:
                            'Quiz title must contain at least 3 characters',
                    },
                    maxLength: {
                        value: 120,
                        message:
                            'Quiz title cannot exceed 120 characters',
                    },
                })}
            />

            <Select
                label="Lecture"
                name="sessionId"
                options={[
                    {
                        value: '',
                        label: 'Select a lecture',
                    },
                    ...availableLectures.map(
                        (lecture) => ({
                            value: getId(lecture),
                            label:
                                lecture.title ||
                                'Untitled lecture',
                        })
                    ),
                ]}
                required
                error={errors.sessionId?.message}
                {...register('sessionId', {
                    required: 'Lecture is required',
                })}
            />

            <Input
                label="Quiz URL"
                name="link"
                type="url"
                placeholder="https://forms.google.com/..."
                required
                error={errors.link?.message}
                {...register('link', {
                    required: 'Quiz URL is required',
                    validate: (value) => {
                        try {
                            const url = new URL(value);

                            if (
                                url.protocol !== 'http:' &&
                                url.protocol !== 'https:'
                            ) {
                                return 'Enter a valid quiz URL';
                            }

                            return true;
                        } catch {
                            return 'Enter a valid quiz URL';
                        }
                    },
                })}
            />

            <Input
                label="Submission Deadline"
                name="submissionDeadline"
                type="datetime-local"
                required
                error={
                    errors.submissionDeadline?.message
                }
                {...register('submissionDeadline', {
                    required:
                        'Submission deadline is required',
                    validate: (value) => {
                        const deadline = new Date(value);

                        if (
                            Number.isNaN(deadline.getTime())
                        ) {
                            return 'Enter a valid deadline';
                        }

                        if (deadline <= new Date()) {
                            return 'Deadline must be in the future';
                        }

                        return true;
                    },
                })}
            />

            <Input
                label="Total Marks"
                name="totalMarks"
                type="number"
                min="1"
                step="0.5"
                required
                error={errors.totalMarks?.message}
                {...register('totalMarks', {
                    required: 'Total marks are required',
                    valueAsNumber: true,
                    min: {
                        value: 1,
                        message:
                            'Total marks must be at least 1',
                    },
                })}
            />

            <Input
                label="Passing Marks"
                name="passingMarks"
                type="number"
                min="0"
                step="0.5"
                required
                error={errors.passingMarks?.message}
                {...register('passingMarks', {
                    required: 'Passing marks are required',
                    valueAsNumber: true,
                    min: {
                        value: 0,
                        message:
                            'Passing marks cannot be negative',
                    },
                    validate: (value) =>
                        Number(value) <= totalMarks ||
                        'Passing marks cannot exceed total marks',
                })}
            />

            <Input
                label="Duration in Minutes"
                name="totaldurationInMins"
                type="number"
                min="1"
                required
                error={
                    errors.totaldurationInMins?.message
                }
                {...register('totaldurationInMins', {
                    required: 'Quiz duration is required',
                    valueAsNumber: true,
                    min: {
                        value: 1,
                        message:
                            'Quiz duration must be at least 1 minute',
                    },
                })}
            />

            <div
                style={{
                    display: 'flex',
                    justifyContent: 'flex-end',
                    gap: 'var(--space-sm)',
                }}
            >
                <Button
                    type="button"
                    variant="ghost"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    Cancel
                </Button>

                <Button
                    type="submit"
                    variant="primary"
                    disabled={
                        isSubmitting ||
                        availableLectures.length === 0
                    }
                >
                    {isSubmitting
                        ? 'Creating...'
                        : 'Create Quiz'}
                </Button>
            </div>
        </form>
    );
}

export default function AdminQuizPanel({
    batchId,
    topics = [],
    lectures = [],
}) {
    const [quizzes, setQuizzes] = useState([]);
    const [quizResults, setQuizResults] = useState([]);

    const [isLoading, setIsLoading] = useState(true);
    const [isLoadingResults, setIsLoadingResults] =
        useState(false);
    const [isDeleting, setIsDeleting] =
        useState(false);

    const [createOpen, setCreateOpen] =
        useState(false);
    const [quizToDelete, setQuizToDelete] =
        useState(null);
    const [resultsQuiz, setResultsQuiz] =
        useState(null);

    const [requestError, setRequestError] =
        useState('');
    const [successMessage, setSuccessMessage] =
        useState('');
    const [templateMessage, setTemplateMessage] =
        useState('');

    const lectureMap = useMemo(
        () =>
            Object.fromEntries(
                lectures.map((lecture) => [
                    getId(lecture),
                    lecture,
                ])
            ),
        [lectures]
    );

    const topicMap = useMemo(
        () =>
            Object.fromEntries(
                topics.map((topic) => [
                    getId(topic),
                    topic.title,
                ])
            ),
        [topics]
    );

    const loadQuizzes = async () => {
        setIsLoading(true);
        setRequestError('');

        try {
            const response = await getQuizzes();

            const quizList = Array.isArray(response)
                ? response
                : response?.quizzes ||
                response?.data ||
                [];

            setQuizzes(
                Array.isArray(quizList)
                    ? quizList
                    : []
            );
        } catch (error) {
            setRequestError(
                error?.response?.data?.message ||
                error?.message ||
                'Failed to load quizzes'
            );

            setQuizzes([]);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadQuizzes();
    }, []);

    useEffect(() => {
        setCreateOpen(false);
        setQuizToDelete(null);
        setResultsQuiz(null);
        setQuizResults([]);
        setRequestError('');
        setSuccessMessage('');
    }, [batchId]);

    const visibleQuizzes = useMemo(
        () =>
            quizzes
                .filter(
                    (quiz) =>
                        !batchId ||
                        quiz.batchId === batchId
                )
                .map((quiz) => {
                    const sessionId =
                        quiz.sessionId ||
                        quiz.lectureId;

                    const lecture =
                        lectureMap[sessionId];

                    const topicId =
                        lecture?.topicId ||
                        lecture?.topicIds?.[0] ||
                        '';

                    return {
                        ...quiz,
                        id: getId(quiz),
                        sessionId,
                        lectureTitle:
                            lecture?.title ||
                            'Lecture unavailable',
                        topicId,
                        platform:
                            detectQuizPlatform(
                                quiz.link
                            ),
                        status: 'published',
                        resultCount:
                            quiz.resultCount || 0,
                    };
                }),
        [quizzes, batchId, lectureMap]
    );

    const handleCreateQuiz = async (data) => {
        setRequestError('');
        setSuccessMessage('');

        try {
            const lecture =
                lectureMap[data.sessionId];

            if (!lecture) {
                throw new Error(
                    'Selected lecture was not found'
                );
            }

            const resolvedBatchId =
                lecture.batchId || batchId;

            if (!resolvedBatchId) {
                throw new Error(
                    'Batch could not be determined for the selected lecture'
                );
            }

            const createdQuiz = await createQuiz({
                title: data.title,
                batchId: resolvedBatchId,
                sessionId: data.sessionId,
                link: data.link,
                submissionDeadline:
                    data.submissionDeadline,
                totalMarks: data.totalMarks,
                passingMarks: data.passingMarks,
                totaldurationInMins:
                    data.totaldurationInMins,
            });

            if (!createdQuiz) {
                await loadQuizzes();
            } else {
                setQuizzes((current) => [
                    createdQuiz,
                    ...current.filter(
                        (quiz) =>
                            getId(quiz) !==
                            getId(createdQuiz)
                    ),
                ]);
            }

            setCreateOpen(false);
            setSuccessMessage(
                'Quiz created successfully.'
            );
        } catch (error) {
            setRequestError(
                error?.response?.data?.message ||
                error?.message ||
                'Failed to create quiz'
            );

            throw error;
        }
    };

    const handleDelete = async () => {
        if (!quizToDelete || isDeleting) {
            return;
        }

        const quizId = getId(quizToDelete);

        if (!quizId) {
            setRequestError(
                'Quiz ID is unavailable'
            );
            return;
        }

        setIsDeleting(true);
        setRequestError('');
        setSuccessMessage('');

        try {
            await deleteQuiz(quizId);

            setQuizzes((current) =>
                current.filter(
                    (quiz) =>
                        getId(quiz) !== quizId
                )
            );

            setQuizToDelete(null);
            setSuccessMessage(
                'Quiz deleted successfully.'
            );
        } catch (error) {
            setRequestError(
                error?.response?.data?.message ||
                error?.message ||
                'Failed to delete quiz'
            );
        } finally {
            setIsDeleting(false);
        }
    };

    const handleCloseDeleteDialog = () => {
        if (isDeleting) {
            return;
        }

        setQuizToDelete(null);
    };

    const handleOpenResults = async (quiz) => {
        const quizId = getId(quiz);

        setResultsQuiz(quiz);
        setQuizResults([]);
        setIsLoadingResults(true);
        setRequestError('');
        setTemplateMessage('');

        try {
            const response = await getQuizResults(
                quizId
            );

            const results = Array.isArray(response)
                ? response
                : response?.results ||
                response?.quizResults ||
                response?.data ||
                [];

            setQuizResults(
                Array.isArray(results)
                    ? results
                    : []
            );
        } catch (error) {
            setRequestError(
                error?.response?.data?.message ||
                error?.message ||
                'Failed to load quiz results'
            );
        } finally {
            setIsLoadingResults(false);
        }
    };

    const handleResultsModalClose = () => {
        setResultsQuiz(null);
        setQuizResults([]);
        setTemplateMessage('');
        setRequestError('');
    };

    const handleDownloadTemplate = () => {
        downloadCSVTemplate({
            filename:
                'template_quiz_results.csv',
            headers:
                QUIZ_RESULTS_TEMPLATE_HEADERS,
            exampleRows:
                QUIZ_RESULTS_TEMPLATE_ROWS,
        });

        setTemplateMessage(
            'Quiz results template downloaded successfully.'
        );
    };

    const columns = [
        {
            key: 'title',
            label: 'Quiz',
            render: (value, row) => (
                <div>
                    <strong>{value}</strong>

                    <div
                        style={{
                            marginTop: '2px',
                            color:
                                'var(--color-text-secondary)',
                            fontSize:
                                'var(--text-xs)',
                        }}
                    >
                        {topicMap[row.topicId] ||
                            row.lectureTitle}
                    </div>
                </div>
            ),
        },
        {
            key: 'lectureTitle',
            label: 'Lecture',
        },
        {
            key: 'platform',
            label: 'Platform',
            render: (value) => (
                <Badge variant="info">
                    {value}
                </Badge>
            ),
        },
        {
            key: 'link',
            label: 'Link',
            render: (value) =>
                value ? (
                    <a
                        href={value}
                        target="_blank"
                        rel="noreferrer"
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '4px',
                            color:
                                'var(--color-accent)',
                            fontWeight:
                                'var(--font-bold)',
                        }}
                    >
                        Open
                        <ExternalLink size={13} />
                    </a>
                ) : (
                    '—'
                ),
        },
        {
            key: 'submissionDeadline',
            label: 'Deadline',
            render: formatDeadline,
        },
        {
            key: 'totalMarks',
            label: 'Marks',
            render: (value, row) =>
                `${row.passingMarks}/${value}`,
        },
        {
            key: 'totaldurationInMins',
            label: 'Duration',
            render: (value) =>
                `${value} min`,
        },
        {
            key: 'status',
            label: 'Status',
            render: (value) => (
                <Badge
                    variant="success"
                    dot
                >
                    {value}
                </Badge>
            ),
        },
        {
            key: 'actions',
            label: 'Actions',
            render: (_, row) => (
                <div
                    style={{
                        display: 'flex',
                        gap: 'var(--space-xs)',
                    }}
                >
                    <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                            handleOpenResults(row)
                        }
                    >
                        Results
                    </Button>

                    <Button
                        type="button"
                        variant="danger"
                        size="sm"
                        onClick={() =>
                            setQuizToDelete(row)
                        }
                    >
                        <Trash2 size={14} />
                    </Button>
                </div>
            ),
        },
    ];

    const resultColumns = [
        {
            key: 'studentName',
            label: 'Student',
            render: (value, row) =>
                value ||
                row.student?.name ||
                row.studentId ||
                'Unknown student',
        },
        {
            key: 'score',
            label: 'Score',
            render: (value, row) => (
                <strong>
                    {value ?? row.marksApplied ?? 0}/
                    {row.maxScore ||
                        resultsQuiz?.totalMarks ||
                        5}
                </strong>
            ),
        },
        {
            key: 'feedback',
            label: 'Feedback',
            render: (value) => value || '—',
        },
    ];

    return (
        <>
            <div
                style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 'var(--space-lg)',
                }}
            >
                <div
                    style={{
                        display: 'flex',
                        justifyContent:
                            'space-between',
                        alignItems: 'center',
                    }}
                >
                    <div>
                        <h3
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--space-xs)',
                                fontSize:
                                    'var(--text-lg)',
                                fontWeight:
                                    'var(--font-bold)',
                            }}
                        >
                            <ClipboardCheck size={20} />
                            Quiz Management
                        </h3>

                        <p
                            style={{
                                marginTop: '4px',
                                color:
                                    'var(--color-text-secondary)',
                            }}
                        >
                            Create and manage quizzes for
                            lectures in this batch.
                        </p>
                    </div>

                    <Button
                        type="button"
                        variant="primary"
                        size="sm"
                        onClick={() => {
                            setRequestError('');
                            setSuccessMessage('');
                            setCreateOpen(true);
                        }}
                        disabled={
                            lectures.length === 0 ||
                            visibleQuizzes.length >=
                            lectures.length
                        }
                    >
                        <Plus size={15} />
                        Create Quiz
                    </Button>
                </div>

                {requestError && (
                    <div
                        style={{
                            padding:
                                'var(--space-sm) var(--space-md)',
                            borderRadius:
                                'var(--radius-md)',
                            background:
                                'var(--color-error-light)',
                            color:
                                'var(--color-error)',
                            fontSize:
                                'var(--text-sm)',
                            fontWeight:
                                'var(--font-semibold)',
                        }}
                    >
                        {requestError}
                    </div>
                )}

                {successMessage && (
                    <div
                        style={{
                            padding:
                                'var(--space-sm) var(--space-md)',
                            borderRadius:
                                'var(--radius-md)',
                            background:
                                'var(--color-success-light)',
                            color:
                                'var(--color-success)',
                            fontSize:
                                'var(--text-sm)',
                            fontWeight:
                                'var(--font-semibold)',
                        }}
                    >
                        {successMessage}
                    </div>
                )}

                {isLoading ? (
                    <div
                        style={{
                            padding: 'var(--space-lg)',
                            textAlign: 'center',
                            color:
                                'var(--color-text-secondary)',
                        }}
                    >
                        Loading quizzes...
                    </div>
                ) : (
                    <DataTable
                        columns={columns}
                        data={visibleQuizzes}
                        searchPlaceholder="Search quizzes..."
                    />
                )}
            </div>

            <Modal
                isOpen={createOpen}
                onClose={() =>
                    setCreateOpen(false)
                }
                title="Create Quiz"
                size="lg"
            >
                {requestError && (
                    <div
                        style={{
                            marginBottom:
                                'var(--space-md)',
                            padding:
                                'var(--space-sm) var(--space-md)',
                            borderRadius:
                                'var(--radius-md)',
                            background:
                                'var(--color-error-light)',
                            color:
                                'var(--color-error)',
                            fontSize:
                                'var(--text-sm)',
                        }}
                    >
                        {requestError}
                    </div>
                )}

                <AdminQuizForm
                    lectures={lectures}
                    quizzes={visibleQuizzes}
                    onSubmit={handleCreateQuiz}
                    onCancel={() =>
                        setCreateOpen(false)
                    }
                />
            </Modal>

            <Modal
                isOpen={Boolean(resultsQuiz)}
                onClose={handleResultsModalClose}
                title="Quiz Results"
                size="lg"
            >
                {resultsQuiz && (
                    <div
                        style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 'var(--space-lg)',
                        }}
                    >
                        <div>
                            <Button
                                type="button"
                                variant="secondary"
                                size="sm"
                                onClick={
                                    handleDownloadTemplate
                                }
                            >
                                <Download size={16} />
                                Download Quiz Results
                                Template
                            </Button>
                        </div>

                        {templateMessage && (
                            <Badge variant="success">
                                <CheckCircle size={14} />
                                {templateMessage}
                            </Badge>
                        )}

                        <div
                            style={{
                                padding:
                                    'var(--space-sm) var(--space-md)',
                                border:
                                    '2px solid var(--border-color)',
                                backgroundColor:
                                    'var(--color-bg)',
                                color:
                                    'var(--color-text-secondary)',
                                fontSize:
                                    'var(--text-xs)',
                                lineHeight: 1.6,
                            }}
                        >
                            Required columns:
                            <br />
                            <strong>
                                studentId, quizId, score,
                                maxScore
                            </strong>
                        </div>

                        {isLoadingResults ? (
                            <div
                                style={{
                                    padding:
                                        'var(--space-lg)',
                                    textAlign: 'center',
                                    color:
                                        'var(--color-text-secondary)',
                                }}
                            >
                                Loading quiz results...
                            </div>
                        ) : (
                            <DataTable
                                columns={resultColumns}
                                data={quizResults}
                                searchable={false}
                            />
                        )}
                    </div>
                )}
            </Modal>

            <ConfirmDialog
                isOpen={Boolean(quizToDelete)}
                title="Delete Quiz"
                message={
                    quizToDelete
                        ? `Delete "${quizToDelete.title}"?`
                        : ''
                }
                confirmLabel="Delete"
                variant="danger"
                loading={isDeleting}
                onConfirm={handleDelete}
                onClose={handleCloseDeleteDialog}
            />
        </>
    );
}