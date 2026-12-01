import { exists, mapValues } from '../../runtime.ts';
import {
  GetWorldPurchaseResponseDataExperience,
  GetWorldPurchaseResponseDataExperienceFromJSON,
  GetWorldPurchaseResponseDataExperienceFromJSONTyped,
  GetWorldPurchaseResponseDataExperienceToJSON,
} from './GetWorldPurchaseResponseDataExperience.ts';
import {
  GetWorldPurchaseResponseDataProduct,
  GetWorldPurchaseResponseDataProductFromJSON,
  GetWorldPurchaseResponseDataProductFromJSONTyped,
  GetWorldPurchaseResponseDataProductToJSON,
} from './GetWorldPurchaseResponseDataProduct.ts';
import {
  ListWorldExperienceDropTablesItemOdds,
  ListWorldExperienceDropTablesItemOddsFromJSON,
  ListWorldExperienceDropTablesItemOddsFromJSONTyped,
  ListWorldExperienceDropTablesItemOddsToJSON,
} from './ListWorldExperienceDropTablesItemOdds.ts';

export interface GetWorldPurchaseResponseData {
  id: string;
  status: string;
  experience?: GetWorldPurchaseResponseDataExperience | null;
  product?: GetWorldPurchaseResponseDataProduct | null;
  priceCents: number;
  taxCents: number;
  totalCents: number;
  currency: string;
  odds?: Array<ListWorldExperienceDropTablesItemOdds> | null;
  dropTableHash?: string | null;
  creatorSharePct: number;
  expiresAt: string;
}

export function GetWorldPurchaseResponseDataFromJSON(json: any): GetWorldPurchaseResponseData {
  return GetWorldPurchaseResponseDataFromJSONTyped(json, false);
}

export function GetWorldPurchaseResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldPurchaseResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'status': json['status'],
    'experience': !exists(json, 'experience') ? undefined : GetWorldPurchaseResponseDataExperienceFromJSON(json['experience']),
    'product': !exists(json, 'product') ? undefined : GetWorldPurchaseResponseDataProductFromJSON(json['product']),
    'priceCents': json['priceCents'],
    'taxCents': json['taxCents'],
    'totalCents': json['totalCents'],
    'currency': json['currency'],
    'odds': !exists(json, 'odds') ? undefined : (json['odds'] === null ? null : (json['odds'] as Array<any>).map(ListWorldExperienceDropTablesItemOddsFromJSON)),
    'dropTableHash': !exists(json, 'dropTableHash') ? undefined : json['dropTableHash'],
    'creatorSharePct': json['creatorSharePct'],
    'expiresAt': json['expiresAt'],
  };
}

export function GetWorldPurchaseResponseDataToJSON(value?: GetWorldPurchaseResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'status': value.status,
    'experience': GetWorldPurchaseResponseDataExperienceToJSON(value.experience),
    'product': GetWorldPurchaseResponseDataProductToJSON(value.product),
    'priceCents': value.priceCents,
    'taxCents': value.taxCents,
    'totalCents': value.totalCents,
    'currency': value.currency,
    'odds': value.odds === undefined ? undefined : (value.odds === null ? null : (value.odds as Array<any>).map(ListWorldExperienceDropTablesItemOddsToJSON)),
    'dropTableHash': value.dropTableHash,
    'creatorSharePct': value.creatorSharePct,
    'expiresAt': value.expiresAt,
  };
}

