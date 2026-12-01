import { exists, mapValues } from '../../runtime.ts';
export interface CreateBuyerAgentSessionTurnRequest {
  text?: string;
  /**
   * "Find me this": a photo, base64 (a data: prefix is fine). Clients downscale to ~1024px first.
   */
  imageBase64?: string;
}

export function CreateBuyerAgentSessionTurnRequestFromJSON(json: any): CreateBuyerAgentSessionTurnRequest {
  return CreateBuyerAgentSessionTurnRequestFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionTurnRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'text': !exists(json, 'text') ? undefined : json['text'],
    'imageBase64': !exists(json, 'imageBase64') ? undefined : json['imageBase64'],
  };
}

export function CreateBuyerAgentSessionTurnRequestToJSON(value?: CreateBuyerAgentSessionTurnRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'text': value.text,
    'imageBase64': value.imageBase64,
  };
}

