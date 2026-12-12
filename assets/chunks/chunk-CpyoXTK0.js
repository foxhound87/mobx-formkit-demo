var e=`/*
  Form: Soft Delete
  Fields Props Definition
*/

const fields = [
  'teamName',
  'rows',
  'rows[].id',
  'rows[].name',
];

const values = {
  teamName: 'Q1 Roadmap',
  rows: [
    { id: 1, name: 'Authentication' },
    { id: 7, name: 'Billing' },
    { id: 9, name: 'Notifications' },
  ],
};

const labels = {
  teamName: 'Project',
  rows: 'Tasks',
  'rows[].id': 'ID',
  'rows[].name': 'Task',
};

const placeholders = {
  teamName: 'Enter the project name',
  'rows[].name': 'Enter the task name',
};

export default {
  fields,
  values,
  labels,
  placeholders,
};
`;export{e as default};