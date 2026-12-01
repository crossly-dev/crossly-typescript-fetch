import { exists, mapValues } from '../../runtime.ts';
import {
  CreateListingCheckDuplicateResponseMatches,
  CreateListingCheckDuplicateResponseMatchesFromJSON,
  CreateListingCheckDuplicateResponseMatchesFromJSONTyped,
  CreateListingCheckDuplicateResponseMatchesToJSON,
} from './CreateListingCheckDuplicateResponseMatches.ts';

export interface CreateListingCheckDuplicateResponse {
  matches: Array<CreateListingCheckDuplicateResponseMatches>;
}

export function CreateListingCheckDuplicateResponseFromJSON(json: any): CreateListingCheckDuplicateResponse {
  return CreateListingCheckDuplicateResponseFromJSONTyped(json, false);
}

export function CreateListingCheckDuplicateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateListingCheckDuplicateResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'matches': ((json['matches'] as Array<any>).map(CreateListingCheckDuplicateResponseMatchesFromJSON)),
  };
}

export function CreateListingCheckDuplicateResponseToJSON(value?: CreateListingCheckDuplicateResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'matches': ((value.matches as Array<any>).map(CreateListingCheckDuplicateResponseMatchesToJSON)),
  };
}

