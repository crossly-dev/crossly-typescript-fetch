import { exists } from '../../runtime.ts';
import { CreateStorefrontConsignmentConsignorAgreementRequestTerms, CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON, CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON } from './CreateStorefrontConsignmentConsignorAgreementRequestTerms.ts';
export interface UpdateStorefrontConsignmentSettingRequest {
	accepting?: boolean;
	showOnProfile?: boolean;
	intro?: string | null;
	terms?: CreateStorefrontConsignmentConsignorAgreementRequestTerms;
}
export function UpdateStorefrontConsignmentSettingRequestFromJSON(json: any): UpdateStorefrontConsignmentSettingRequest {
	return UpdateStorefrontConsignmentSettingRequestFromJSONTyped(json, false);
}
export function UpdateStorefrontConsignmentSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateStorefrontConsignmentSettingRequest {
	if (json == null) return json;
	return {
		'accepting': json['accepting'] ?? undefined,
		'showOnProfile': json['showOnProfile'] ?? undefined,
		'intro': json['intro'] ?? undefined,
		'terms': !exists(json, 'terms') ? undefined : CreateStorefrontConsignmentConsignorAgreementRequestTermsFromJSON(json['terms']),
	};
}
export function UpdateStorefrontConsignmentSettingRequestToJSON(value?: UpdateStorefrontConsignmentSettingRequest | null): any {
	if (value == null) return value;
	return {
		'accepting': value.accepting,
		'showOnProfile': value.showOnProfile,
		'intro': value.intro,
		'terms': CreateStorefrontConsignmentConsignorAgreementRequestTermsToJSON(value.terms),
	};
}
