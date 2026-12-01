export interface CreateToolboxAssetUseResponseDataNodes {
	_class: string;
	name?: string | null;
	props?: { [key: string]: any; } | null;
	attributes?: { [key: string]: any; } | null;
	tags?: Array<string> | null;
	children?: Array<{ [key: string]: any; }> | null;
}
export function CreateToolboxAssetUseResponseDataNodesFromJSON(json: any): CreateToolboxAssetUseResponseDataNodes {
	return CreateToolboxAssetUseResponseDataNodesFromJSONTyped(json, false);
}
export function CreateToolboxAssetUseResponseDataNodesFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateToolboxAssetUseResponseDataNodes {
	if (json == null) return json;
	return {
		'_class': json['class'],
		'name': json['name'] ?? undefined,
		'props': json['props'] ?? undefined,
		'attributes': json['attributes'] ?? undefined,
		'tags': json['tags'] ?? undefined,
		'children': json['children'] ?? undefined,
	};
}
export function CreateToolboxAssetUseResponseDataNodesToJSON(value?: CreateToolboxAssetUseResponseDataNodes | null): any {
	if (value == null) return value;
	return {
		'class': value._class,
		'name': value.name,
		'props': value.props,
		'attributes': value.attributes,
		'tags': value.tags,
		'children': value.children,
	};
}
