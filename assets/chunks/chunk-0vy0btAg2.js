var e=`import React from 'react';
import { observer } from 'mobx-react';

export default observer(({ field, type = 'text' }: { field: any; type?: string }) => (
  <div className="mb-4">
    <label
      htmlFor={field.id}
      className="form-label"
    >
      {field.label}
    </label>
    <input
      type={type}
      className={\`form-input \${field.error ? 'form-input-error' : ''}\`}
      aria-describedby="name-desc"
      {...field.bind()}
    />
    {field.error && (
      <p className="form-error-text">{field.error}</p>
    )}
  </div>
));
`;export{e as default};