import { exists } from '../../runtime.ts';
import { GetWorldStudioClassResponseDataOneOf1Classes, GetWorldStudioClassResponseDataOneOf1ClassesFromJSON, GetWorldStudioClassResponseDataOneOf1ClassesToJSON } from './GetWorldStudioClassResponseDataOneOf1Classes.ts';
import { GetWorldStudioClassResponseDataOneOf1Encodings, GetWorldStudioClassResponseDataOneOf1EncodingsFromJSON, GetWorldStudioClassResponseDataOneOf1EncodingsToJSON } from './GetWorldStudioClassResponseDataOneOf1Encodings.ts';
import { GetWorldStudioClassResponseDataOneOfProps, GetWorldStudioClassResponseDataOneOfPropsFromJSON, GetWorldStudioClassResponseDataOneOfPropsToJSON } from './GetWorldStudioClassResponseDataOneOfProps.ts';
export interface GetWorldStudioClassResponseData {
	name?: string;
	_super?: string | null;
	_abstract?: boolean;
	service?: boolean;
	insertable: any | null;
	ancestry?: Array<string>;
	props?: Array<GetWorldStudioClassResponseDataOneOfProps>;
	schemaHash?: number;
	services?: Array<string>;
	classes?: Array<GetWorldStudioClassResponseDataOneOf1Classes>;
	encodings?: GetWorldStudioClassResponseDataOneOf1Encodings;
}
export function GetWorldStudioClassResponseDataFromJSON(json: any): GetWorldStudioClassResponseData {
	return GetWorldStudioClassResponseDataFromJSONTyped(json, false);
}
export function GetWorldStudioClassResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetWorldStudioClassResponseData {
	if (json == null) return json;
	return {
		'name': json['name'] ?? undefined,
		'_super': json['super'] ?? undefined,
		'_abstract': json['abstract'] ?? undefined,
		'service': json['service'] ?? undefined,
		'insertable': json['insertable'],
		'ancestry': json['ancestry'] ?? undefined,
		'props': !exists(json, 'props') ? undefined : ((json['props'] as Array<any>).map(GetWorldStudioClassResponseDataOneOfPropsFromJSON)),
		'schemaHash': json['schemaHash'] ?? undefined,
		'services': json['services'] ?? undefined,
		'classes': !exists(json, 'classes') ? undefined : ((json['classes'] as Array<any>).map(GetWorldStudioClassResponseDataOneOf1ClassesFromJSON)),
		'encodings': !exists(json, 'encodings') ? undefined : GetWorldStudioClassResponseDataOneOf1EncodingsFromJSON(json['encodings']),
	};
}
export function GetWorldStudioClassResponseDataToJSON(value?: GetWorldStudioClassResponseData | null): any {
	if (value == null) return value;
	return {
		'name': value.name,
		'super': value._super,
		'abstract': value._abstract,
		'service': value.service,
		'insertable': value.insertable,
		'ancestry': value.ancestry,
		'props': value.props === undefined ? undefined : ((value.props as Array<any>).map(GetWorldStudioClassResponseDataOneOfPropsToJSON)),
		'schemaHash': value.schemaHash,
		'services': value.services,
		'classes': value.classes === undefined ? undefined : ((value.classes as Array<any>).map(GetWorldStudioClassResponseDataOneOf1ClassesToJSON)),
		'encodings': GetWorldStudioClassResponseDataOneOf1EncodingsToJSON(value.encodings),
	};
}
