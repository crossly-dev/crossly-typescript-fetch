import { exists } from '../../runtime.ts';
import { CreateFieldRulePreviewRequestRules, CreateFieldRulePreviewRequestRulesFromJSON, CreateFieldRulePreviewRequestRulesToJSON } from './CreateFieldRulePreviewRequestRules.ts';
export interface CreateFieldRulePreviewRequest {
	platform: string;
	accountSlot?: number | null;
	/** Preview against a real listing… */
	listingId?: string;
	/** …or an inline sample (title/description/brand/price/category/tags/…). */
	sample?: { [key: string]: any; };
	/** Unsaved draft rules to preview instead of the stored ones. */
	rules?: Array<CreateFieldRulePreviewRequestRules>;
}
export function CreateFieldRulePreviewRequestFromJSON(json: any): CreateFieldRulePreviewRequest {
	return CreateFieldRulePreviewRequestFromJSONTyped(json, false);
}
export function CreateFieldRulePreviewRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateFieldRulePreviewRequest {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'accountSlot': json['accountSlot'] ?? undefined,
		'listingId': json['listingId'] ?? undefined,
		'sample': json['sample'] ?? undefined,
		'rules': !exists(json, 'rules') ? undefined : ((json['rules'] as Array<any>).map(CreateFieldRulePreviewRequestRulesFromJSON)),
	};
}
export function CreateFieldRulePreviewRequestToJSON(value?: CreateFieldRulePreviewRequest | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'accountSlot': value.accountSlot,
		'listingId': value.listingId,
		'sample': value.sample,
		'rules': value.rules === undefined ? undefined : ((value.rules as Array<any>).map(CreateFieldRulePreviewRequestRulesToJSON)),
	};
}
