import { exists } from '../../runtime.ts';
import { CreateStorefrontConsignmentConsignorAgreementRequest, CreateStorefrontConsignmentConsignorAgreementRequestFromJSON, CreateStorefrontConsignmentConsignorAgreementRequestToJSON } from './CreateStorefrontConsignmentConsignorAgreementRequest.ts';
export interface CreateStorefrontConsignmentConsignorRequest {
	name: string;
	email?: string | null;
	phone?: string | null;
	payoutMethod?: CreateStorefrontConsignmentConsignorRequestPayoutMethodEnum;
	stripeAccountId?: string | null;
	notes?: string | null;
	agreement?: CreateStorefrontConsignmentConsignorAgreementRequest;
}
export enum CreateStorefrontConsignmentConsignorRequestPayoutMethodEnum {
	Manual = 'manual',
	StripeConnectTransfer = 'stripe_connect_transfer'
}
export function CreateStorefrontConsignmentConsignorRequestFromJSON(json: any): CreateStorefrontConsignmentConsignorRequest {
	return CreateStorefrontConsignmentConsignorRequestFromJSONTyped(json, false);
}
export function CreateStorefrontConsignmentConsignorRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStorefrontConsignmentConsignorRequest {
	if (json == null) return json;
	return {
		'name': json['name'],
		'email': json['email'] ?? undefined,
		'phone': json['phone'] ?? undefined,
		'payoutMethod': json['payoutMethod'] ?? undefined,
		'stripeAccountId': json['stripeAccountId'] ?? undefined,
		'notes': json['notes'] ?? undefined,
		'agreement': !exists(json, 'agreement') ? undefined : CreateStorefrontConsignmentConsignorAgreementRequestFromJSON(json['agreement']),
	};
}
export function CreateStorefrontConsignmentConsignorRequestToJSON(value?: CreateStorefrontConsignmentConsignorRequest | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'email': value.email,
		'phone': value.phone,
		'payoutMethod': value.payoutMethod,
		'stripeAccountId': value.stripeAccountId,
		'notes': value.notes,
		'agreement': CreateStorefrontConsignmentConsignorAgreementRequestToJSON(value.agreement),
	};
}
