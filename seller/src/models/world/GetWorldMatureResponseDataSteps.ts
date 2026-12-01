import { exists, mapValues } from '../../runtime.ts';
export interface GetWorldMatureResponseDataSteps {
  step: GetWorldMatureResponseDataStepsStepEnum;
  message: string;
  actionable: boolean;
}

export enum GetWorldMatureResponseDataStepsStepEnum {
  Region = 'region',
  Restricted = 'restricted',
  OptIn = 'opt_in',
  SignIn = 'sign_in',
  AddBirthMonth = 'add_birth_month',
  TooYoung = 'too_young',
  VerifyId = 'verify_id',
  VerifyIdAge = 'verify_id_age',
  IdTooYoung = 'id_too_young',
  Parental = 'parental'
}

export function GetWorldMatureResponseDataStepsFromJSON(json: any): GetWorldMatureResponseDataSteps {
  return GetWorldMatureResponseDataStepsFromJSONTyped(json, false);
}

export function GetWorldMatureResponseDataStepsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldMatureResponseDataSteps {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'step': json['step'],
    'message': json['message'],
    'actionable': json['actionable'],
  };
}

export function GetWorldMatureResponseDataStepsToJSON(value?: GetWorldMatureResponseDataSteps | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'step': value.step,
    'message': value.message,
    'actionable': value.actionable,
  };
}

