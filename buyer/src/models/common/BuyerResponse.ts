import { exists, mapValues } from '../../runtime.ts';
import {
  DeleteBuyerAgentSessionResponse,
  DeleteBuyerAgentSessionResponseFromJSON,
  DeleteBuyerAgentSessionResponseFromJSONTyped,
  DeleteBuyerAgentSessionResponseToJSON,
} from '../agent/DeleteBuyerAgentSessionResponse.ts';

export interface BuyerResponse {
  data: DeleteBuyerAgentSessionResponse;
}

export function BuyerResponseFromJSON(json: any): BuyerResponse {
  return BuyerResponseFromJSONTyped(json, false);
}

export function BuyerResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): BuyerResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': DeleteBuyerAgentSessionResponseFromJSON(json['data']),
  };
}

export function BuyerResponseToJSON(value?: BuyerResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': DeleteBuyerAgentSessionResponseToJSON(value.data),
  };
}

