import type FieldInterface from "mobx-formkit/lib/models/FieldInterface";
import type FormInterface from "mobx-formkit/lib/models/FormInterface";
import Form, { Field } from "mobx-formkit";

export default {
  onInit(field: FieldInterface) {
    // override default bindings for all text inputs
    this.state.form.name === "Register Material" &&
      field.set("bindings", "MaterialTextField");
  },

  onSuccess(fieldset: FieldInterface) {
    console.log("Form Values (fieldset)", fieldset.values());
  },

  onError(fieldset: FieldInterface) {
    console.log("Form Errors (fieldset)", fieldset.errors());
  },

  onSubmit(field: FieldInterface) {
    console.log("-> onSubmit HOOK -", field.path, "- isValid?", field.isValid);
  },

  onClear(field: FieldInterface) {
    console.log("-> onClear HOOK -", field.path);
  },

  onReset(field: FieldInterface) {
    console.log("-> onReset HOOK -", field.path);
  },

  onChange(field: FieldInterface) {
    console.log("-> onChange HOOK -", field.path, field.value);
  },

  onFocus: (field: FieldInterface) => {
    console.log("-> onFocus HOOK -", field.path, field.value);
  },

  onBlur: (field: FieldInterface) => {
    console.log("-> onBlur HOOK -", field.path, field.value);
  },

  onToggle: (field: FieldInterface) => {
    console.log("-> onToggle HOOK -", field.path, field.value);
  },

  onKeyDown: (field: FieldInterface) => {
    console.log("-> onKeyDown HOOK -", field.path, field.value);
  },
};
