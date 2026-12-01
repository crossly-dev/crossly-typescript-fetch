import { exists, mapValues } from '../../runtime.ts';
import {
  CreateInboxConversationBulkAiRespondResponseResults,
  CreateInboxConversationBulkAiRespondResponseResultsFromJSON,
  CreateInboxConversationBulkAiRespondResponseResultsFromJSONTyped,
  CreateInboxConversationBulkAiRespondResponseResultsToJSON,
} from './CreateInboxConversationBulkAiRespondResponseResults.ts';

export interface CreateInboxConversationBulkAiRespondResponse {
  results: Array<CreateInboxConversationBulkAiRespondResponseResults>;
}

export function CreateInboxConversationBulkAiRespondResponseFromJSON(json: any): CreateInboxConversationBulkAiRespondResponse {
  return CreateInboxConversationBulkAiRespondResponseFromJSONTyped(json, false);
}

export function CreateInboxConversationBulkAiRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkAiRespondResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'results': ((json['results'] as Array<any>).map(CreateInboxConversationBulkAiRespondResponseResultsFromJSON)),
  };
}

export function CreateInboxConversationBulkAiRespondResponseToJSON(value?: CreateInboxConversationBulkAiRespondResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'results': ((value.results as Array<any>).map(CreateInboxConversationBulkAiRespondResponseResultsToJSON)),
  };
}

