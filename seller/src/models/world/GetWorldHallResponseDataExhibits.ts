import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldHallResponseDataExhibitsLoan,
  GetWorldHallResponseDataExhibitsLoanFromJSON,
  GetWorldHallResponseDataExhibitsLoanFromJSONTyped,
  GetWorldHallResponseDataExhibitsLoanToJSON,
} from './GetWorldHallResponseDataExhibitsLoan.ts';

export interface GetWorldHallResponseDataExhibits {
  skuId: string;
  name: string;
  brand?: string | null;
  imageUrl: string;
  thumbUrl?: string | null;
  retailCents?: number | null;
  lowestAskCents?: number | null;
  lastSaleCents?: number | null;
  /**
   * The 3D object it stands on its plinth as (shared listing-space.ts catalogueModel). Optional on the wire.
   */
  model?: string | null;
  loan?: GetWorldHallResponseDataExhibitsLoan | null;
}

export function GetWorldHallResponseDataExhibitsFromJSON(json: any): GetWorldHallResponseDataExhibits {
  return GetWorldHallResponseDataExhibitsFromJSONTyped(json, false);
}

export function GetWorldHallResponseDataExhibitsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldHallResponseDataExhibits {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'skuId': json['skuId'],
    'name': json['name'],
    'brand': !exists(json, 'brand') ? undefined : json['brand'],
    'imageUrl': json['imageUrl'],
    'thumbUrl': !exists(json, 'thumbUrl') ? undefined : json['thumbUrl'],
    'retailCents': !exists(json, 'retailCents') ? undefined : json['retailCents'],
    'lowestAskCents': !exists(json, 'lowestAskCents') ? undefined : json['lowestAskCents'],
    'lastSaleCents': !exists(json, 'lastSaleCents') ? undefined : json['lastSaleCents'],
    'model': !exists(json, 'model') ? undefined : json['model'],
    'loan': !exists(json, 'loan') ? undefined : GetWorldHallResponseDataExhibitsLoanFromJSON(json['loan']),
  };
}

export function GetWorldHallResponseDataExhibitsToJSON(value?: GetWorldHallResponseDataExhibits | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'skuId': value.skuId,
    'name': value.name,
    'brand': value.brand,
    'imageUrl': value.imageUrl,
    'thumbUrl': value.thumbUrl,
    'retailCents': value.retailCents,
    'lowestAskCents': value.lowestAskCents,
    'lastSaleCents': value.lastSaleCents,
    'model': value.model,
    'loan': GetWorldHallResponseDataExhibitsLoanToJSON(value.loan),
  };
}

