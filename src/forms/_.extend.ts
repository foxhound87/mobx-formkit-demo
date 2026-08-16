import vjf from 'mobx-formkit/validators/VJF';
import dvr from 'mobx-formkit/validators/DVR';
import validatorjs from './validatorjs';

import MobxFormkit from 'mobx-formkit';

import formHooks from './_.hooks.form';
import bindings from './_.bindings';
import dvrExtend from './extension/dvr';
// import svkExtend from './extension/svk';

export default class Form<F extends Record<string, any> = Record<string, any>> extends MobxFormkit<F> {

  bindings() {
    return bindings;
  }

  hooks() {
    return formHooks;
  }

  plugins() {
    return {
      vjf: vjf(),
      dvr: dvr({
        package: validatorjs,
        extend: dvrExtend,
      }),
    };
  }

  options() {
    return {
      defaultGenericError: 'Invalid Data',
      autoParseNumbers: true,
    };
  }
}
