import { exists } from '../../runtime.ts';
import { CreateAutomaticDiscountPreviewRequestCart, CreateAutomaticDiscountPreviewRequestCartFromJSON, CreateAutomaticDiscountPreviewRequestCartToJSON } from '../automatic/CreateAutomaticDiscountPreviewRequestCart.ts';
import { CreatePromoRulePreviewRequestDraft, CreatePromoRulePreviewRequestDraftFromJSON, CreatePromoRulePreviewRequestDraftToJSON } from './CreatePromoRulePreviewRequestDraft.ts';
export interface CreatePromoRulePreviewRequest {
	cart: Array<CreateAutomaticDiscountPreviewRequestCart>;
	draft?: CreatePromoRulePreviewRequestDraft;
}
export function CreatePromoRulePreviewRequestFromJSON(json: any): CreatePromoRulePreviewRequest {
	return CreatePromoRulePreviewRequestFromJSONTyped(json, false);
}
export function CreatePromoRulePreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePromoRulePreviewRequest {
	if (json == null) return json;
	return {
		'cart': ((json['cart'] as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartFromJSON)),
		'draft': !exists(json, 'draft') ? undefined : CreatePromoRulePreviewRequestDraftFromJSON(json['draft']),
	};
}
export function CreatePromoRulePreviewRequestToJSON(value?: CreatePromoRulePreviewRequest | null): any {
	if (value == null) return value;
	return {
		'cart': ((value.cart as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartToJSON)),
		'draft': CreatePromoRulePreviewRequestDraftToJSON(value.draft),
	};
}
