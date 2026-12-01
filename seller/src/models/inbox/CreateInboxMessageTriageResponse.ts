import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxMessageTriageResponse {
  aiIntent?: string | null;
  aiUrgency?: string | null;
  aiScamScore?: number | null;
  aiSuggestedReply?: string | null;
  aiTriagedAt?: Date | null;
}

export function CreateInboxMessageTriageResponseFromJSON(json: any): CreateInboxMessageTriageResponse {
  return CreateInboxMessageTriageResponseFromJSONTyped(json, false);
}

export function CreateInboxMessageTriageResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxMessageTriageResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'aiIntent': !exists(json, 'aiIntent') ? undefined : json['aiIntent'],
    'aiUrgency': !exists(json, 'aiUrgency') ? undefined : json['aiUrgency'],
    'aiScamScore': !exists(json, 'aiScamScore') ? undefined : json['aiScamScore'],
    'aiSuggestedReply': !exists(json, 'aiSuggestedReply') ? undefined : json['aiSuggestedReply'],
    'aiTriagedAt': !exists(json, 'aiTriagedAt') ? undefined : (json['aiTriagedAt'] === null ? null : new Date(json['aiTriagedAt'])),
  };
}

export function CreateInboxMessageTriageResponseToJSON(value?: CreateInboxMessageTriageResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'aiIntent': value.aiIntent,
    'aiUrgency': value.aiUrgency,
    'aiScamScore': value.aiScamScore,
    'aiSuggestedReply': value.aiSuggestedReply,
    'aiTriagedAt': value.aiTriagedAt === undefined ? undefined : (value.aiTriagedAt === null ? null : value.aiTriagedAt.toISOString()),
  };
}

