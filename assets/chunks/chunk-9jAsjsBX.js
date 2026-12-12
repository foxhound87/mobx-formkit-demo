var e=`/*
  Form: Soft Delete with deletedAt
  Fields Props Definition
*/

const fields = [
  'projectName',
  'tasks',
  'tasks[].id',
  'tasks[].name',
  'tasks[].deletedAt',
];

const values = {
  projectName: 'Release 1.6',
  tasks: [
    { id: 1, name: 'Write the changelog', deletedAt: null },
    { id: 7, name: 'Publish on npm', deletedAt: null },
    { id: 9, name: 'Announce the release', deletedAt: null },
  ],
};

const labels = {
  projectName: 'Project',
  tasks: 'Tasks',
  'tasks[].id': 'ID',
  'tasks[].name': 'Task',
  'tasks[].deletedAt': 'Deleted at',
};

const placeholders = {
  projectName: 'Enter the project name',
  'tasks[].name': 'Enter the task name',
};

const options = {
  tasks: {
    softDelete: (task) => !!task.$('id').value,
    // the flagged rows are sent with the timestamp set by the app
    outputDeletedFields: (task) => ({
      id: task.$('id').value,
      deletedAt: task.$('deletedAt').value,
    }),
  },
};

export default {
  fields,
  values,
  labels,
  placeholders,
  options,
};
`;export{e as default};