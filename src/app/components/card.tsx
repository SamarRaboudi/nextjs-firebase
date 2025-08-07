import {
  ClipboardIcon,
  ArrowPathIcon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';

const iconMap = {
  todo: ClipboardIcon,
  inProgress: ArrowPathIcon,
  done: CheckCircleIcon,
};

type CardType = 'todo' | 'inProgress' | 'done';

export function Card({
  title,
  value,
  type,
}: {
  title: string;
  value: number | string;
  type: CardType;
}) {
  const Icon = iconMap[type];

  return (
    <div className="rounded-xl bg-sky-100 p-2 shadow-sm w-full max-w-sm">
      <div className="flex p-4">
        {Icon ? <Icon className="h-5 w-5 text-gray-700" /> : null}
        <h3 className="ml-2 text-sm font-medium">{title}</h3>
      </div>
      <p className="truncate rounded-xl bg-white px-4 py-8 text-center text-2xl font-bold">
        {value}
      </p>
    </div>
  );
}

