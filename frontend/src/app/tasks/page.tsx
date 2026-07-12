import ProtectedRouteGate from '@/components/auth/ProtectedRouteGate';
import Board from '@/components/tasks/Board';
import DateSelector from '@/components/tasks/DateSelector';

export default function TasksPage() {
  return (
    <ProtectedRouteGate>
      <div className="p-6 px-12 max-w-8xl mx-auto">
        <DateSelector />
        <Board />
      </div>
    </ProtectedRouteGate>
  );
}
