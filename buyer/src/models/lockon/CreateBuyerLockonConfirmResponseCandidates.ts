import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerLockonConfirmResponseCandidates {
  /**
   * Where it came from, so a confirmation can be validated.
   */
  identifierNs: string;
  identifierValue: string;
  title: string;
  imageUrl?: string | null;
  priceCents?: number | null;
  storeName?: string | null;
}

export function CreateBuyerLockonConfirmResponseCandidatesFromJSON(json: any): CreateBuyerLockonConfirmResponseCandidates {
  return CreateBuyerLockonConfirmResponseCandidatesFromJSONTyped(json, false);
}

export function CreateBuyerLockonConfirmResponseCandidatesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLockonConfirmResponseCandidates {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'identifierNs': json['identifierNs'],
    'identifierValue': json['identifierValue'],
    'title': json['title'],
    'imageUrl': !exists(json, 'imageUrl') ? undefined : json['imageUrl'],
    'priceCents': !exists(json, 'priceCents') ? undefined : json['priceCents'],
    'storeName': !exists(json, 'storeName') ? undefined : json['storeName'],
  };
}

export function CreateBuyerLockonConfirmResponseCandidatesToJSON(value?: CreateBuyerLockonConfirmResponseCandidates | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'identifierNs': value.identifierNs,
    'identifierValue': value.identifierValue,
    'title': value.title,
    'imageUrl': value.imageUrl,
    'priceCents': value.priceCents,
    'storeName': value.storeName,
  };
}

