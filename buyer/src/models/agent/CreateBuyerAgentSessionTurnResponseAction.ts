import { exists } from '../../runtime.ts';
import { CreateBuyerAgentSessionTurnResponseActionQuote, CreateBuyerAgentSessionTurnResponseActionQuoteFromJSON, CreateBuyerAgentSessionTurnResponseActionQuoteToJSON } from './CreateBuyerAgentSessionTurnResponseActionQuote.ts';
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
	if (json == null) return json;
	return {
		'completeWith': json['completeWith'] ?? undefined,
		'ok': json['ok'],
		'message': json['message'],
		'quote': !exists(json, 'quote') ? undefined : CreateBuyerAgentSessionTurnResponseActionQuoteFromJSON(json['quote']),
		'type': json['type'],
		'option': json['option'] ?? undefined,
		'amountDollars': json['amountDollars'] ?? undefined,
	};
}
export function CreateBuyerAgentSessionTurnResponseActionToJSON(value?: CreateBuyerAgentSessionTurnResponseAction | null): any {
	if (value == null) return value;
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
