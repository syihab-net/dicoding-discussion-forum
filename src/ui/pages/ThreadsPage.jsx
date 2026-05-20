import { useEffect, useMemo } from 'react';
import { useAppDispatch, useAppSelector } from '../../states/hooks';
import ThreadCard from '../components/ThreadCard';
import ThreadComposer from '../components/ThreadComposer';
import Loader from '../components/Loader';
import {
  createNewThread,
  openThreadsPage,
  selectThreadsState,
  toggleThreadVoteAsync,
} from '../../states/threads/threadsSlice';
import { selectAuthState } from '../../states/auth/authSlice';
import { selectUsersState } from '../../states/users/usersSlice';

const ThreadsPage = () => {
  const dispatch = useAppDispatch();
  const threadsState = useAppSelector(selectThreadsState);
  const usersState = useAppSelector(selectUsersState);
  const authState = useAppSelector(selectAuthState);

  useEffect(() => {
    dispatch(openThreadsPage());
  }, [dispatch]);

  const decoratedThreads = useMemo(() => {
    const userMap = usersState.list.reduce((acc, user) => {
      acc[user.id] = user;
      return acc;
    }, {});

    return [...threadsState.items]
      .map((thread) => {
        const owner = userMap[thread.ownerId] || thread.owner;
        return {
          ...thread,
          owner,
          ownerName: owner?.name,
        };
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }, [threadsState.items, usersState.list]);

  const handleCreateThread = async (payload) => {
    const result = await dispatch(createNewThread(payload));
    if (createNewThread.rejected.match(result)) {
      return false;
    }
    return true;
  };

  const handleVote = (threadId, direction) => {
    if (!authState.user) return;
    dispatch(
      toggleThreadVoteAsync({
        threadId,
        direction,
        userId: authState.user.id,
      }),
    );
  };

  return (
    <div className="threads-page">
      <ThreadComposer
        onSubmit={handleCreateThread}
        status={threadsState.creationStatus}
        error={threadsState.creationError}
      />
      <section className="threads-list">
        {threadsState.status === 'loading' && <Loader message="Memuat thread..." />}
        {usersState.status === 'failed' && usersState.error && <p className="form-error">{usersState.error}</p>}
        {threadsState.status === 'failed' && <p className="form-error">{threadsState.error}</p>}
        {threadsState.status === 'succeeded' && decoratedThreads.length === 0 && (
          <p className="empty-state">Belum ada thread.</p>
        )}
        {decoratedThreads.map((thread) => (
          <ThreadCard
            key={thread.id}
            thread={thread}
            currentUserId={authState.user?.id}
            onVote={(direction) => handleVote(thread.id, direction)}
            disabled={threadsState.voteStatus === 'loading'}
          />
        ))}
      </section>
    </div>
  );
};

export default ThreadsPage;
