import { exists, mapValues } from '../../runtime.ts';
export interface CreateGeoLocationCheckResponseRule {
  kind: string;
  country?: string;
  state?: string;
  group?: CreateGeoLocationCheckResponseRuleGroupEnum;
  level?: CreateGeoLocationCheckResponseRuleLevelEnum;
  code?: string;
  label?: string | null;
  match?: string;
  value?: string;
  from?: string;
  to?: string;
  _class?: string;
}

export enum CreateGeoLocationCheckResponseRuleGroupEnum {
  AkHi = 'US_AK_HI',
  Territories = 'US_TERRITORIES',
  Military = 'US_MILITARY',
  Contiguous = 'US_CONTIGUOUS'
}/**
*/
export enum CreateGeoLocationCheckResponseRuleLevelEnum {
  Csa = 'csa',
  Cbsa = 'cbsa'
}

export function CreateGeoLocationCheckResponseRuleFromJSON(json: any): CreateGeoLocationCheckResponseRule {
  return CreateGeoLocationCheckResponseRuleFromJSONTyped(json, false);
}

export function CreateGeoLocationCheckResponseRuleFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateGeoLocationCheckResponseRule {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'country': !exists(json, 'country') ? undefined : json['country'],
    'state': !exists(json, 'state') ? undefined : json['state'],
    'group': !exists(json, 'group') ? undefined : json['group'],
    'level': !exists(json, 'level') ? undefined : json['level'],
    'code': !exists(json, 'code') ? undefined : json['code'],
    'label': !exists(json, 'label') ? undefined : json['label'],
    'match': !exists(json, 'match') ? undefined : json['match'],
    'value': !exists(json, 'value') ? undefined : json['value'],
    'from': !exists(json, 'from') ? undefined : json['from'],
    'to': !exists(json, 'to') ? undefined : json['to'],
    '_class': !exists(json, 'class') ? undefined : json['class'],
  };
}

export function CreateGeoLocationCheckResponseRuleToJSON(value?: CreateGeoLocationCheckResponseRule | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'country': value.country,
    'state': value.state,
    'group': value.group,
    'level': value.level,
    'code': value.code,
    'label': value.label,
    'match': value.match,
    'value': value.value,
    'from': value.from,
    'to': value.to,
    'class': value._class,
  };
}

