var e=`import React from 'react';
import { observer } from 'mobx-react';
import { Plus, RotateCcw, Trash2 } from 'lucide-react';
import Input from '../inputs/SimpleInput';
import FormControls from '../controls/FormControls';

export default observer(({ form }) => {
  const tasks = form.$('tasks');

  const remove = (task) => {
    task.$('deletedAt').value = new Date().toISOString();
    tasks.del(task.key);
  };

  const undo = (task) => {
    tasks.undelete(task.key);
    task.$('deletedAt').value = '';
  };

  return (
    <form>
      <div className="card">
        <div className="card-header">
          <h2 className="text-lg font-medium text-surface-900">Soft Delete with deletedAt</h2>
          <p className="text-sm text-surface-500 mt-0.5">
            <code className="text-xs bg-surface-100 px-1 py-0.5 rounded font-mono">outputDeletedFields</code> emits
            <code className="text-xs bg-surface-100 px-1 py-0.5 rounded font-mono ml-1">{'{ id, deletedAt }'}</code>
            instead of a destroy flag
          </p>
        </div>
        <div className="card-body">
          <Input field={form.$('projectName')} />

          <div className="divider !my-4" />
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-medium text-surface-700">
              Tasks <span className="text-surface-400 font-normal">— {tasks.size} in the form</span>
            </label>
            <button
              type="button"
              onClick={() => tasks.add()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand-500 text-white px-3 py-1.5 text-xs font-medium hover:bg-brand-600 transition-colors"
            >
              <Plus size={14} />
              Add Task
            </button>
          </div>

          <div className="space-y-3">
            {tasks.map((task) => {
              const saved = !!task.$('id').value;
              const deletedAt = task.$('deletedAt').value;
              return (
                <div
                  key={task.key}
                  className={\`relative rounded-lg border p-3 pr-24 transition-colors \${
                    task.deleted
                      ? 'bg-amber-50 border-amber-200'
                      : 'bg-surface-50 border-surface-200'
                  }\`}
                >
                  <div className="absolute top-2 right-2 flex items-center gap-1">
                    {task.deleted && (
                      <button
                        type="button"
                        onClick={() => undo(task)}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-brand-600 hover:bg-brand-50 transition-colors"
                      >
                        <RotateCcw size={12} />
                        Undelete
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => remove(task)}
                      className="p-1 rounded-md text-surface-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-surface-200 text-surface-600">
                      {saved ? \`#\${task.$('id').value}\` : 'new'}
                    </span>
                    {deletedAt && (
                      <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-amber-100 text-amber-700">
                        deletedAt: {deletedAt}
                      </span>
                    )}
                  </div>

                  <Input field={task.$('name')} />
                </div>
              );
            })}
          </div>

          <div className="divider !my-4" />
          <div>
            <p className="text-xs font-medium text-surface-500 mb-2">
              <code className="bg-surface-100 px-1 py-0.5 rounded font-mono">form.values()</code> — what the API receives
            </p>
            <pre className="text-[11px] bg-surface-900 text-surface-100 rounded-lg p-3 overflow-x-auto">
              {JSON.stringify(form.values(), null, 2)}
            </pre>
          </div>
        </div>
        <div className="card-footer">
          <FormControls form={form} />
        </div>
      </div>
    </form>
  );
});
`;export{e as default};