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

const options = {
  rows: {
    // saved rows are flagged, new rows are removed
    softDelete: (row) => !!row.$('id').value,
    // the flagged rows are sent to the API with a destroy flag
    outputDeletedFields: (row) => ({ id: row.$('id').value, _destroy: true }),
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