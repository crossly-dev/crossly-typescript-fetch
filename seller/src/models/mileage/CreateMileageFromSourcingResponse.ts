import { exists, mapValues } from '../../runtime.ts';
import {
  CreateMileageFromSourcingResponseSuggestions,
  CreateMileageFromSourcingResponseSuggestionsFromJSON,
  CreateMileageFromSourcingResponseSuggestionsFromJSONTyped,
  CreateMileageFromSourcingResponseSuggestionsToJSON,
} from './CreateMileageFromSourcingResponseSuggestions.ts';

export interface CreateMileageFromSourcingResponse {
  suggestions: Array<CreateMileageFromSourcingResponseSuggestions>;
}

export function CreateMileageFromSourcingResponseFromJSON(json: any): CreateMileageFromSourcingResponse {
  return CreateMileageFromSourcingResponseFromJSONTyped(json, false);
}

export function CreateMileageFromSourcingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateMileageFromSourcingResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'suggestions': ((json['suggestions'] as Array<any>).map(CreateMileageFromSourcingResponseSuggestionsFromJSON)),
  };
}

export function CreateMileageFromSourcingResponseToJSON(value?: CreateMileageFromSourcingResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'suggestions': ((value.suggestions as Array<any>).map(CreateMileageFromSourcingResponseSuggestionsToJSON)),
  };
}

