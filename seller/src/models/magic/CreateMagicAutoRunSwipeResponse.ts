import { exists, mapValues } from '../../runtime.ts';
import {
  ListMagicAutoRunDecisionsItem,
  ListMagicAutoRunDecisionsItemFromJSON,
  ListMagicAutoRunDecisionsItemFromJSONTyped,
  ListMagicAutoRunDecisionsItemToJSON,
} from './ListMagicAutoRunDecisionsItem.ts';

export interface CreateMagicAutoRunSwipeResponse {
  decision: ListMagicAutoRunDecisionsItem;
}

export function CreateMagicAutoRunSwipeResponseFromJSON(json: any): CreateMagicAutoRunSwipeResponse {
  return CreateMagicAutoRunSwipeResponseFromJSONTyped(json, false);
}

export function CreateMagicAutoRunSwipeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMagicAutoRunSwipeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'decision': ListMagicAutoRunDecisionsItemFromJSON(json['decision']),
  };
}

export function CreateMagicAutoRunSwipeResponseToJSON(value?: CreateMagicAutoRunSwipeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'decision': ListMagicAutoRunDecisionsItemToJSON(value.decision),
  };
}

