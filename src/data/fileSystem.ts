export type FileType = "file" | "folder";

export interface FileNode {
  id: string;
  name: string;
  type: FileType;
  content?: string;
  children?: FileNode[];
  isOpen?: boolean;
}

export const initialFileSystem: FileNode[] = [
  {
    id: "bp",
    name: "Behavior Pack",
    type: "folder",
    isOpen: true,
    children: [
      {
        id: "bp_manifest",
        name: "manifest.json",
        type: "file",
        content: JSON.stringify(
          {
            format_version: 2,
            header: {
              name: "My Edu Mod BP",
              description: "Behavior Pack for Minecraft Education Edition",
              uuid: "12345678-1234-1234-1234-1234567890ab",
              version: [1, 0, 0],
              min_engine_version: [1, 19, 0],
            },
            modules: [
              {
                type: "data",
                uuid: "87654321-4321-4321-4321-ba0987654321",
                version: [1, 0, 0],
              },
            ],
          },
          null,
          2
        ),
      },
      {
        id: "bp_entities",
        name: "entities",
        type: "folder",
        isOpen: true,
        children: [
          {
            id: "bp_entity_custom",
            name: "custom_entity.json",
            type: "file",
            content: JSON.stringify(
              {
                format_version: "1.19.0",
                "minecraft:entity": {
                  description: {
                    identifier: "mymod:custom_entity",
                    is_spawnable: true,
                    is_summonable: true,
                    is_experimental: false,
                  },
                  components: {
                    "minecraft:health": {
                      value: 20,
                      max: 20,
                    },
                    "minecraft:movement": {
                      value: 0.25,
                    },
                    "minecraft:collision_box": {
                      width: 0.6,
                      height: 1.8,
                    },
                    "minecraft:physics": {},
                    "minecraft:type_family": {
                      family: ["custom", "mob"],
                    },
                  },
                },
              },
              null,
              2
            ),
          },
        ],
      },
      {
        id: "bp_blocks",
        name: "blocks",
        type: "folder",
        children: [
          {
            id: "bp_block_custom",
            name: "custom_block.json",
            type: "file",
            content: JSON.stringify(
              {
                format_version: "1.19.0",
                "minecraft:block": {
                  description: {
                    identifier: "mymod:custom_block",
                  },
                  components: {
                    "minecraft:destroy_time": 1.5,
                    "minecraft:friction": 0.6,
                  },
                },
              },
              null,
              2
            ),
          },
        ],
      },
      {
        id: "bp_items",
        name: "items",
        type: "folder",
        children: [
          {
            id: "bp_item_custom",
            name: "custom_item.json",
            type: "file",
            content: JSON.stringify(
              {
                format_version: "1.19.0",
                "minecraft:item": {
                  description: {
                    identifier: "mymod:custom_item",
                  },
                  components: {
                    "minecraft:max_stack_size": 16,
                  },
                },
              },
              null,
              2
            ),
          },
        ],
      },
    ],
  },
  {
    id: "rp",
    name: "Resource Pack",
    type: "folder",
    children: [
      {
        id: "rp_manifest",
        name: "manifest.json",
        type: "file",
        content: JSON.stringify(
          {
            format_version: 2,
            header: {
              name: "My Edu Mod RP",
              description: "Resource Pack for Minecraft Education Edition",
              uuid: "abcdef12-3456-7890-abcd-ef1234567890",
              version: [1, 0, 0],
              min_engine_version: [1, 19, 0],
            },
            modules: [
              {
                type: "resources",
                uuid: "09876543-21fe-dcba-0987-654321fedcba",
                version: [1, 0, 0],
              },
            ],
          },
          null,
          2
        ),
      },
    ],
  },
];
