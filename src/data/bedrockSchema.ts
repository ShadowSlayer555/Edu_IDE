export const bedrockSchema = {
  entity: {
    components: {
      "minecraft:health": {
        description: "Defines the health and maximum health of the entity.",
        properties: {
          value: { type: "number", default: 10 },
          max: { type: "number", default: 10 },
        },
      },
      "minecraft:movement": {
        description: "Defines the movement speed of the entity.",
        properties: {
          value: { type: "number", default: 0.25 },
        },
      },
      "minecraft:collision_box": {
        description: "Sets the width and height of the Entity's collision box.",
        properties: {
          width: { type: "number", default: 1.0 },
          height: { type: "number", default: 1.0 },
        },
      },
      "minecraft:interact": {
        description: "Defines interactions with this entity.",
        properties: {
          interactions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                on_interact: { type: "string" },
                use_item: { type: "boolean", default: false },
                interact_text: { type: "string", default: "action.interact" },
              },
            },
          },
        },
      },
      "minecraft:physics": {
        description: "Defines the physics properties of the entity.",
        properties: {
          has_collision: { type: "boolean", default: true },
          has_gravity: { type: "boolean", default: true },
        },
      },
      "minecraft:type_family": {
        description: "Defines the families this entity belongs to.",
        properties: {
          family: { type: "array", items: { type: "string" }, default: [] },
        },
      },
      "minecraft:behavior.look_at_player": {
        description: "Allows the entity to look at the player.",
        properties: {
          priority: { type: "number", default: 1 },
          look_distance: { type: "number", default: 8.0 },
          probability: { type: "number", default: 0.02 },
        },
      },
      "minecraft:behavior.random_stroll": {
        description: "Allows the entity to randomly stroll around.",
        properties: {
          priority: { type: "number", default: 2 },
          speed_multiplier: { type: "number", default: 1.0 },
        },
      },
      "minecraft:damage_sensor": {
        description: "Defines what events to call when this entity is damaged by specific entities or items.",
        properties: {
          triggers: { type: "array", default: [] }
        }
      },
      "minecraft:equipment": {
        description: "Sets the Equipment table to use for this Entity.",
        properties: {
          table: { type: "string", default: "loot_tables/empty.json" }
        }
      },
      "minecraft:experience_reward": {
        description: "Defines the experience rewarded when this entity dies.",
        properties: {
          on_death: { type: "string", default: "query.last_hit_by_player ? 5 : 0" }
        }
      },
      "minecraft:nameable": {
        description: "Allows this entity to be named (e.g. using a name tag).",
        properties: {
          always_show: { type: "boolean", default: false },
          allow_name_tag_renaming: { type: "boolean", default: true }
        }
      },
      "minecraft:tameable": {
        description: "Defines the rules for an entity to be tamed by the player.",
        properties: {
          probability: { type: "number", default: 0.33 },
          tame_items: { type: "array", default: ["minecraft:bone"] }
        }
      }
    },
  },
  block: {
    components: {
      "minecraft:destroy_time": {
        description: "Sets the time it takes to destroy the block.",
        properties: {
          value: { type: "number", default: 1.0 },
        },
      },
      "minecraft:friction": {
        description: "Sets the friction of the block.",
        properties: {
          value: { type: "number", default: 0.6 },
        },
      },
      "minecraft:light_emission": {
        description: "Sets the light emission of the block.",
        properties: {
          value: { type: "number", default: 0 },
        },
      },
      "minecraft:map_color": {
        description: "Sets the color of the block on a map.",
        properties: {
          color: { type: "string", default: "#FFFFFF" }
        }
      },
      "minecraft:flammable": {
        description: "Describes the flammable properties for this block.",
        properties: {
          catch_chance_modifier: { type: "number", default: 5 },
          destroy_chance_modifier: { type: "number", default: 20 }
        }
      }
    },
  },
  item: {
    components: {
      "minecraft:max_stack_size": {
        description: "Sets the maximum stack size of the item.",
        properties: {
          value: { type: "number", default: 64 },
        },
      },
      "minecraft:icon": {
        description: "Sets the icon of the item.",
        properties: {
          texture: { type: "string", default: "apple" },
        },
      },
      "minecraft:damage": {
        description: "Sets the damage the item deals.",
        properties: {
          value: { type: "number", default: 1 }
        }
      },
      "minecraft:use_duration": {
        description: "Sets the time it takes to use the item.",
        properties: {
          value: { type: "number", default: 32 }
        }
      }
    },
  },
};
