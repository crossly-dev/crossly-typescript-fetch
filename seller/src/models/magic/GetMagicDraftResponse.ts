import { exists, mapValues } from '../../runtime.ts';
import {
  GetMagicDraftResponseDraft,
  GetMagicDraftResponseDraftFromJSON,
  GetMagicDraftResponseDraftFromJSONTyped,
  GetMagicDraftResponseDraftToJSON,
} from './GetMagicDraftResponseDraft.ts';

export interface GetMagicDraftResponse {
  draft: GetMagicDraftResponseDraft;
}

export function GetMagicDraftResponseFromJSON(json: any): GetMagicDraftResponse {
  return GetMagicDraftResponseFromJSONTyped(json, false);
}

export function GetMagicDraftResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMagicDraftResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'draft': GetMagicDraftResponseDraftFromJSON(json['draft']),
  };
}

export function GetMagicDraftResponseToJSON(value?: GetMagicDraftResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'draft': GetMagicDraftResponseDraftToJSON(value.draft),
  };
}

