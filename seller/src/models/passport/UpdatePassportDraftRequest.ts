import { exists, mapValues } from '../../runtime.ts';
export interface UpdatePassportDraftRequest {
  step?: UpdatePassportDraftRequestStepEnum;
  template?: string | null;
  addItemIds?: Array<string>;
  removePassportIds?: Array<string>;
}

export enum UpdatePassportDraftRequestStepEnum {
  Items = 'items',
  Details = 'details',
  Review = 'review',
  Capture = 'capture',
  Attach = 'attach'
}

export function UpdatePassportDraftRequestFromJSON(json: any): UpdatePassportDraftRequest {
  return UpdatePassportDraftRequestFromJSONTyped(json, false);
}

export function UpdatePassportDraftRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePassportDraftRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'step': !exists(json, 'step') ? undefined : json['step'],
    'template': !exists(json, 'template') ? undefined : json['template'],
    'addItemIds': !exists(json, 'addItemIds') ? undefined : json['addItemIds'],
    'removePassportIds': !exists(json, 'removePassportIds') ? undefined : json['removePassportIds'],
  };
}

export function UpdatePassportDraftRequestToJSON(value?: UpdatePassportDraftRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'step': value.step,
    'template': value.template,
    'addItemIds': value.addItemIds,
    'removePassportIds': value.removePassportIds,
  };
}

