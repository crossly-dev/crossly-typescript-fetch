export enum GetWorldPolicyMeResponseDataPlayStepsItem {
  Region = 'region',
  ParentLink = 'parent_link'
}

export function GetWorldPolicyMeResponseDataPlayStepsItemFromJSON(json: any): GetWorldPolicyMeResponseDataPlayStepsItem {
  return GetWorldPolicyMeResponseDataPlayStepsItemFromJSONTyped(json, false);
}

export function GetWorldPolicyMeResponseDataPlayStepsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPolicyMeResponseDataPlayStepsItem {
  return json as GetWorldPolicyMeResponseDataPlayStepsItem;
}

export function GetWorldPolicyMeResponseDataPlayStepsItemToJSON(value?: GetWorldPolicyMeResponseDataPlayStepsItem | null): any {
  return value as any;
}

