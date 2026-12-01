import { exists, mapValues } from '../../runtime.ts';
export interface CreateReturnLabelRequest {
  sendToBuyer?: boolean;
}

export function CreateReturnLabelRequestFromJSON(json: any): CreateReturnLabelRequest {
  return CreateReturnLabelRequestFromJSONTyped(json, false);
}

export function CreateReturnLabelRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateReturnLabelRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'sendToBuyer': !exists(json, 'sendToBuyer') ? undefined : json['sendToBuyer'],
  };
}

export function CreateReturnLabelRequestToJSON(value?: CreateReturnLabelRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'sendToBuyer': value.sendToBuyer,
  };
}

