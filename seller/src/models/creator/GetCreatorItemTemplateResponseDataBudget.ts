import { exists, mapValues } from '../../runtime.ts';
import {
  GetCreatorItemTemplateResponseDataBudgetPhone,
  GetCreatorItemTemplateResponseDataBudgetPhoneFromJSON,
  GetCreatorItemTemplateResponseDataBudgetPhoneFromJSONTyped,
  GetCreatorItemTemplateResponseDataBudgetPhoneToJSON,
} from './GetCreatorItemTemplateResponseDataBudgetPhone.ts';

export interface GetCreatorItemTemplateResponseDataBudget {
  phone: GetCreatorItemTemplateResponseDataBudgetPhone;
  desktop: GetCreatorItemTemplateResponseDataBudgetPhone;
  /**
   * HUMANOID_BONES (22) + a few Spring* bones for dangly parts.
   */
  joints: number;
  /**
   * world-kit ASSET_MAX_BYTES.glb.
   */
  bytes: number;
  /**
   * Colourways one wearable may ship with.
   */
  colourways: number;
}

export function GetCreatorItemTemplateResponseDataBudgetFromJSON(json: any): GetCreatorItemTemplateResponseDataBudget {
  return GetCreatorItemTemplateResponseDataBudgetFromJSONTyped(json, false);
}

export function GetCreatorItemTemplateResponseDataBudgetFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCreatorItemTemplateResponseDataBudget {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'phone': GetCreatorItemTemplateResponseDataBudgetPhoneFromJSON(json['phone']),
    'desktop': GetCreatorItemTemplateResponseDataBudgetPhoneFromJSON(json['desktop']),
    'joints': json['joints'],
    'bytes': json['bytes'],
    'colourways': json['colourways'],
  };
}

export function GetCreatorItemTemplateResponseDataBudgetToJSON(value?: GetCreatorItemTemplateResponseDataBudget | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'phone': GetCreatorItemTemplateResponseDataBudgetPhoneToJSON(value.phone),
    'desktop': GetCreatorItemTemplateResponseDataBudgetPhoneToJSON(value.desktop),
    'joints': value.joints,
    'bytes': value.bytes,
    'colourways': value.colourways,
  };
}

