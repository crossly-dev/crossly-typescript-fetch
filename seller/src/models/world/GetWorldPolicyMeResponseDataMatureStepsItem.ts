export enum GetWorldPolicyMeResponseDataMatureStepsItem {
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

export function GetWorldPolicyMeResponseDataMatureStepsItemFromJSON(json: any): GetWorldPolicyMeResponseDataMatureStepsItem {
  return GetWorldPolicyMeResponseDataMatureStepsItemFromJSONTyped(json, false);
}

export function GetWorldPolicyMeResponseDataMatureStepsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponseDataMatureStepsItem {
  return json as GetWorldPolicyMeResponseDataMatureStepsItem;
}

export function GetWorldPolicyMeResponseDataMatureStepsItemToJSON(value?: GetWorldPolicyMeResponseDataMatureStepsItem | null): any {
  return value as any;
}

