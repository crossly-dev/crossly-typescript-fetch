import { exists } from '../../runtime.ts';
import { CreateAutomaticDiscountPreviewRequestCart, CreateAutomaticDiscountPreviewRequestCartFromJSON, CreateAutomaticDiscountPreviewRequestCartToJSON } from './CreateAutomaticDiscountPreviewRequestCart.ts';
import { CreateAutomaticDiscountPreviewRequestDraft, CreateAutomaticDiscountPreviewRequestDraftFromJSON, CreateAutomaticDiscountPreviewRequestDraftToJSON } from './CreateAutomaticDiscountPreviewRequestDraft.ts';
export interface CreateAutomaticDiscountPreviewRequest {
	cart: Array<CreateAutomaticDiscountPreviewRequestCart>;
	draft?: CreateAutomaticDiscountPreviewRequestDraft;
}
export function CreateAutomaticDiscountPreviewRequestFromJSON(json: any): CreateAutomaticDiscountPreviewRequest {
	return CreateAutomaticDiscountPreviewRequestFromJSONTyped(json, false);
}
export function CreateAutomaticDiscountPreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAutomaticDiscountPreviewRequest {
	if (json == null) return json;
	return {
		'cart': ((json['cart'] as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartFromJSON)),
		'draft': !exists(json, 'draft') ? undefined : CreateAutomaticDiscountPreviewRequestDraftFromJSON(json['draft']),
	};
}
export function CreateAutomaticDiscountPreviewRequestToJSON(value?: CreateAutomaticDiscountPreviewRequest | null): any {
	if (value == null) return value;
	return {
		'cart': ((value.cart as Array<any>).map(CreateAutomaticDiscountPreviewRequestCartToJSON)),
		'draft': CreateAutomaticDiscountPreviewRequestDraftToJSON(value.draft),
	};
}
