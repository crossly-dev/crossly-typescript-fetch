import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerAgentSessionTurnResponseActionQuote,
  CreateBuyerAgentSessionTurnResponseActionQuoteFromJSON,
  CreateBuyerAgentSessionTurnResponseActionQuoteFromJSONTyped,
  CreateBuyerAgentSessionTurnResponseActionQuoteToJSON,
} from './CreateBuyerAgentSessionTurnResponseActionQuote.ts';

export interface CreateBuyerAgentSessionTurnResponseAction {
  completeWith?: string | null;
  ok: boolean;
  message: string;
  quote?: CreateBuyerAgentSessionTurnResponseActionQuote | null;
  type: string;
  option?: number | null;
  amountDollars?: number | null;
}

export function CreateBuyerAgentSessionTurnResponseActionFromJSON(json: any): CreateBuyerAgentSessionTurnResponseAction {
  return CreateBuyerAgentSessionTurnResponseActionFromJSONTyped(json, false);
}

export function CreateBuyerAgentSessionTurnResponseActionFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAgentSessionTurnResponseAction {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'completeWith': !exists(json, 'completeWith') ? undefined : json['completeWith'],
    'ok': json['ok'],
    'message': json['message'],
    'quote': !exists(json, 'quote') ? undefined : CreateBuyerAgentSessionTurnResponseActionQuoteFromJSON(json['quote']),
    'type': json['type'],
    'option': !exists(json, 'option') ? undefined : json['option'],
    'amountDollars': !exists(json, 'amountDollars') ? undefined : json['amountDollars'],
  };
}

export function CreateBuyerAgentSessionTurnResponseActionToJSON(value?: CreateBuyerAgentSessionTurnResponseAction | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'completeWith': value.completeWith,
    'ok': value.ok,
    'message': value.message,
    'quote': CreateBuyerAgentSessionTurnResponseActionQuoteToJSON(value.quote),
    'type': value.type,
    'option': value.option,
    'amountDollars': value.amountDollars,
  };
}

