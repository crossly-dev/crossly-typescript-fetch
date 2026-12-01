import { exists, mapValues } from '../../runtime.ts';
import {
  CreateAiHelpRequestContext,
  CreateAiHelpRequestContextFromJSON,
  CreateAiHelpRequestContextFromJSONTyped,
  CreateAiHelpRequestContextToJSON,
} from './CreateAiHelpRequestContext.ts';

export interface CreateAiHelpRequest {
  question: string;
  context: Array<CreateAiHelpRequestContext>;
  model?: string;
}

export function CreateAiHelpRequestFromJSON(json: any): CreateAiHelpRequest {
  return CreateAiHelpRequestFromJSONTyped(json, false);
}

export function CreateAiHelpRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiHelpRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'question': json['question'],
    'context': ((json['context'] as Array<any>).map(CreateAiHelpRequestContextFromJSON)),
    'model': !exists(json, 'model') ? undefined : json['model'],
  };
}

export function CreateAiHelpRequestToJSON(value?: CreateAiHelpRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'question': value.question,
    'context': ((value.context as Array<any>).map(CreateAiHelpRequestContextToJSON)),
    'model': value.model,
  };
}

