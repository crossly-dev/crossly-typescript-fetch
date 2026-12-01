import { exists } from '../../runtime.ts';
import { CreateStorefrontSitePreviewResponseDataTradeGate, CreateStorefrontSitePreviewResponseDataTradeGateFromJSON, CreateStorefrontSitePreviewResponseDataTradeGateToJSON } from './CreateStorefrontSitePreviewResponseDataTradeGate.ts';
import { CreateStorefrontSitePreviewResponseDataTradeTerms, CreateStorefrontSitePreviewResponseDataTradeTermsFromJSON, CreateStorefrontSitePreviewResponseDataTradeTermsToJSON } from './CreateStorefrontSitePreviewResponseDataTradeTerms.ts';
import { CreateStorefrontSitePreviewResponseDataTradeViewer, CreateStorefrontSitePreviewResponseDataTradeViewerFromJSON, CreateStorefrontSitePreviewResponseDataTradeViewerToJSON } from './CreateStorefrontSitePreviewResponseDataTradeViewer.ts';
/** W6: present on the trade site — its gating, what this viewer may see, the store's trade terms. */
export interface CreateStorefrontSitePreviewResponseDataTrade {
	audience: string;
	gating: CreateStorefrontSitePreviewResponseDataTradeGatingEnum;
	gate: CreateStorefrontSitePreviewResponseDataTradeGate;
	viewer: CreateStorefrontSitePreviewResponseDataTradeViewer;
	terms?: CreateStorefrontSitePreviewResponseDataTradeTerms | null;
}
export enum CreateStorefrontSitePreviewResponseDataTradeGatingEnum {
	Public = 'public',
	ApprovedOnly = 'approved_only',
	PricesPrivate = 'prices_private'
}
export function CreateStorefrontSitePreviewResponseDataTradeFromJSON(json: any): CreateStorefrontSitePreviewResponseDataTrade {
	return CreateStorefrontSitePreviewResponseDataTradeFromJSONTyped(json, false);
}
export function CreateStorefrontSitePreviewResponseDataTradeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontSitePreviewResponseDataTrade {
	if (json == null) return json;
	return {
		'audience': json['audience'],
		'gating': json['gating'],
		'gate': CreateStorefrontSitePreviewResponseDataTradeGateFromJSON(json['gate']),
		'viewer': CreateStorefrontSitePreviewResponseDataTradeViewerFromJSON(json['viewer']),
		'terms': !exists(json, 'terms') ? undefined : CreateStorefrontSitePreviewResponseDataTradeTermsFromJSON(json['terms']),
	};
}
export function CreateStorefrontSitePreviewResponseDataTradeToJSON(value?: CreateStorefrontSitePreviewResponseDataTrade | null): any {
	if (value == null) return value;
	return {
		'audience': value.audience,
		'gating': value.gating,
		'gate': CreateStorefrontSitePreviewResponseDataTradeGateToJSON(value.gate),
		'viewer': CreateStorefrontSitePreviewResponseDataTradeViewerToJSON(value.viewer),
		'terms': CreateStorefrontSitePreviewResponseDataTradeTermsToJSON(value.terms),
	};
}
