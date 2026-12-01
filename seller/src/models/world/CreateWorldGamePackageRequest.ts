import { exists, mapValues } from '../../runtime.ts';
import {
  PathBase64,
  PathBase64FromJSON,
  PathBase64FromJSONTyped,
  PathBase64ToJSON,
} from '../common/PathBase64.ts';

export interface CreateWorldGamePackageRequest {
  files: Array<PathBase64>;
  piecePriceBaseUnits?: string;
  maxSupply?: number | null;
  /**
   * false: store it as a DRAFT, checked but not queued for review (games/lifecycle.ts submits it later).
   */
  submit?: boolean;
}

export function CreateWorldGamePackageRequestFromJSON(json: any): CreateWorldGamePackageRequest {
  return CreateWorldGamePackageRequestFromJSONTyped(json, false);
}

export function CreateWorldGamePackageRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGamePackageRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'files': ((json['files'] as Array<any>).map(PathBase64FromJSON)),
    'piecePriceBaseUnits': !exists(json, 'piecePriceBaseUnits') ? undefined : json['piecePriceBaseUnits'],
    'maxSupply': !exists(json, 'maxSupply') ? undefined : json['maxSupply'],
    'submit': !exists(json, 'submit') ? undefined : json['submit'],
  };
}

export function CreateWorldGamePackageRequestToJSON(value?: CreateWorldGamePackageRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'files': ((value.files as Array<any>).map(PathBase64ToJSON)),
    'piecePriceBaseUnits': value.piecePriceBaseUnits,
    'maxSupply': value.maxSupply,
    'submit': value.submit,
  };
}

