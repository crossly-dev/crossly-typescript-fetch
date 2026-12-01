import { exists, mapValues } from '../../runtime.ts';
export interface CreateOrderTakeOverRequest {
  mode?: CreateOrderTakeOverRequestModeEnum;
  confirm?: boolean;
  returnTo?: string;
}

export enum CreateOrderTakeOverRequestModeEnum {
  Full = 'full',
  Direct = 'direct'
}

export function CreateOrderTakeOverRequestFromJSON(json: any): CreateOrderTakeOverRequest {
  return CreateOrderTakeOverRequestFromJSONTyped(json, false);
}

export function CreateOrderTakeOverRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateOrderTakeOverRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'mode': !exists(json, 'mode') ? undefined : json['mode'],
    'confirm': !exists(json, 'confirm') ? undefined : json['confirm'],
    'returnTo': !exists(json, 'returnTo') ? undefined : json['returnTo'],
  };
}

export function CreateOrderTakeOverRequestToJSON(value?: CreateOrderTakeOverRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'mode': value.mode,
    'confirm': value.confirm,
    'returnTo': value.returnTo,
  };
}

