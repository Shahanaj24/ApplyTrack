import { Link } from 'react-router-dom'
import Icon from './Icon'

export default function ApplicationActions({ application, onDelete, deleting }) {
  return (
    <div className="flex items-center gap-1">
      <Link
        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
        to={`/applications/${application._id}`}
        aria-label={`View ${application.companyName}`}
        title="View details"
      >
        <Icon name="chevron" size={18} />
      </Link>
      <Link
        className="rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-blue-700"
        to={`/applications/${application._id}/edit`}
        aria-label={`Edit ${application.companyName}`}
        title="Edit application"
      >
        <Icon name="edit" size={17} />
      </Link>
      <button
        className="rounded-lg p-2 text-slate-500 hover:bg-rose-50 hover:text-rose-700 disabled:opacity-50"
        type="button"
        onClick={() => onDelete(application)}
        disabled={deleting}
        aria-label={`Delete ${application.companyName}`}
        title="Delete application"
      >
        <Icon name="trash" size={17} />
      </button>
    </div>
  )
}
