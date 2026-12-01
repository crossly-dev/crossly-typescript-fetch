import { exists, mapValues } from '../../runtime.ts';
export interface GetMagicDraftResponseDraft {
  id: string;
  createdAt: Date;
  userId: string;
  listingId?: string | null;
  runId: string;
  selectedMatchKeys?: Array<string> | null;
  chosenPriceCents?: number | null;
  chosenQuantity?: number | null;
  chosenCondition?: string | null;
}

export function GetMagicDraftResponseDraftFromJSON(json: any): GetMagicDraftResponseDraft {
  return GetMagicDraftResponseDraftFromJSONTyped(json, false);
}

export function GetMagicDraftResponseDraftFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMagicDraftResponseDraft {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'createdAt': (new Date(json['createdAt'])),
    'userId': json['userId'],
    'listingId': !exists(json, 'listingId') ? undefined : json['listingId'],
    'runId': json['runId'],
    'selectedMatchKeys': !exists(json, 'selectedMatchKeys') ? undefined : json['selectedMatchKeys'],
    'chosenPriceCents': !exists(json, 'chosenPriceCents') ? undefined : json['chosenPriceCents'],
    'chosenQuantity': !exists(json, 'chosenQuantity') ? undefined : json['chosenQuantity'],
    'chosenCondition': !exists(json, 'chosenCondition') ? undefined : json['chosenCondition'],
  };
}

export function GetMagicDraftResponseDraftToJSON(value?: GetMagicDraftResponseDraft | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'createdAt': (value.createdAt.toISOString()),
    'userId': value.userId,
    'listingId': value.listingId,
    'runId': value.runId,
    'selectedMatchKeys': value.selectedMatchKeys,
    'chosenPriceCents': value.chosenPriceCents,
    'chosenQuantity': value.chosenQuantity,
    'chosenCondition': value.chosenCondition,
  };
}

