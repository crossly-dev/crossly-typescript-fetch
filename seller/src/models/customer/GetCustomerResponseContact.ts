import { exists } from '../../runtime.ts';
import { GetCustomerResponseContactAddress, GetCustomerResponseContactAddressFromJSON, GetCustomerResponseContactAddressToJSON } from './GetCustomerResponseContactAddress.ts';
export interface GetCustomerResponseContact {
	email?: string | null;
	name?: string | null;
	phone?: string | null;
	address?: GetCustomerResponseContactAddress | null;
	/** Where the address came from, so the UI can say. */
	addressPlatform?: string | null;
}
export function GetCustomerResponseContactFromJSON(json: any): GetCustomerResponseContact {
	return GetCustomerResponseContactFromJSONTyped(json, false);
}
export function GetCustomerResponseContactFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCustomerResponseContact {
	if (json == null) return json;
	return {
		'email': json['email'] ?? undefined,
		'name': json['name'] ?? undefined,
		'phone': json['phone'] ?? undefined,
		'address': !exists(json, 'address') ? undefined : GetCustomerResponseContactAddressFromJSON(json['address']),
		'addressPlatform': json['addressPlatform'] ?? undefined,
	};
}
export function GetCustomerResponseContactToJSON(value?: GetCustomerResponseContact | null): any {
	if (value == null) return value;
	return {
		'email': value.email,
		'name': value.name,
		'phone': value.phone,
		'address': GetCustomerResponseContactAddressToJSON(value.address),
		'addressPlatform': value.addressPlatform,
	};
}
