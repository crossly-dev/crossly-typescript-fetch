import { exists, mapValues } from '../../runtime.ts';
export interface CreateInboxConversationBulkResponse {
  affected: number;
}

export function CreateInboxConversationBulkResponseFromJSON(json: any): CreateInboxConversationBulkResponse {
  return CreateInboxConversationBulkResponseFromJSONTyped(json, false);
}

export function CreateInboxConversationBulkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateInboxConversationBulkResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'affected': json['affected'],
  };
}

export function CreateInboxConversationBulkResponseToJSON(value?: CreateInboxConversationBulkResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'affected': value.affected,
  };
}

