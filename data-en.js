/* English copy for the selected demos. */
window.DATA_EN = {
  "cats": {
    "layout": {
      "desc": "Page skeleton, sections, and adjustable space. First, determine the structure, then let the content grow naturally.",
      "lead": "From a single divider to a full-page Scaffold, all layout components stay in the background."
    },
    "form": {
      "desc": "Input, selection, validation, and actions. Turn every step into easy-to-understand micro-feedback.",
      "lead": "Forms are not hurdles, but conversations. Clearly communicate errors, and keep successes understated."
    },
    "data": {
      "desc": "Avatars, logos, calendars, and lists. Give works and information a clear hierarchy.",
      "lead": "Display components are responsible for \"instant comprehension,\" and interactions are only used where there is actual action."
    },
    "tile": {
      "desc": "Selectable blocks. Use the entire area to achieve better hit rates and clearer selection states.",
      "lead": "Tiles are more suitable than a single line of text when options need to be seen, understood, and clicked."
    },
    "navigation": {
      "desc": "Tell users where they are now, where they can go, and how to get back.",
      "lead": "Navigation components do not create paths; they only clarify existing paths."
    },
    "feedback": {
      "desc": "Progress, prompts, and status. Make the system still understandable while waiting.",
      "lead": "Each piece of feedback should answer two questions: What happened? What happens next?"
    },
    "overlay": {
      "desc": "Dialog boxes, panels, menus, and prompts. Interrupt only when necessary.",
      "lead": "Pop-ups are for focus management, not decoration. There is a reason for entering, and there is a path for exiting."
    },
    "foundation": {
      "desc": "The invisible foundation shared by all components: focus, pop-up layer, portal, and press.",
      "lead": "Users can't see them, but every smooth interaction starts with them."
    }
  },
  "comps": {
    "button": {
      "desc": "Trigger the main action, submit the form, or take the user to the next valuable interface.",
      "usage": "Only one primary button is retained in a view. The text of buttons at the same level begins with a verb and describes the result rather than the operation process.",
      "variants": "Primary · Secondary · Outline · Ghost · Danger · Icon",
      "states": "Default · Hover · Focus · Pressed · Loading · Disabled",
      "a11y": [
        "Real buttons take precedence, and icon buttons must have a perceivable name.",
        "Retain the original width during loading, use `aria-busy` to indicate the status, and prevent duplicate submissions."
      ],
      "props": [
        [
          "variant",
          "Primary Button / Secondary Button / Outline / Ghost / Danger"
        ],
        [
          "size",
          "sm / md / lg"
        ],
        [
          "loading",
          "Loading state, prevents repeated triggering"
        ],
        [
          "onPress",
          "Callback after pressing"
        ]
      ]
    },
    "checkbox": {
      "desc": "Select multiple options from a set of independent options, or confirm a clear statement.",
      "usage": "The results of multiple selections should be able to be canceled at any time. Default selections are only used when the user explicitly needs them and can explain the reason.",
      "variants": "Independent · With description · Partially selected",
      "states": "Unselected · Selected · Partially selected · Disabled · Error",
      "a11y": [
        "Tapping the label can also toggle the selection; do not make the checkbox look like a round radio button.",
        "The three states of \"Select All\" should be expressed as an indeterminate state, rather than randomly set to selected."
      ],
      "props": [
        [
          "checked",
          "Currently selected or not"
        ],
        [
          "indeterminate",
          "Used when sub-items are partially selected"
        ],
        [
          "label",
          "Clickable label"
        ],
        [
          "onChanged",
          "Value change callback"
        ]
      ]
    },
    "switch": {
      "desc": "Binary setting that takes effect immediately. It is worth using a switch only if you can see the results immediately after switching.",
      "usage": "Settings that require clicking \"Save\" to take effect have been changed to Checkboxes; confirmation is required before enabling dangerous capabilities.",
      "variants": "Basic · With description · With loading",
      "states": "Off · On · Hover · Focus · Loading · Disabled",
      "a11y": [
        "Use `role=\"switch\"` and `aria-checked`; press the spacebar to toggle.",
        "Do not use color alone to indicate status changes; move the slider or update the text at the same time."
      ],
      "props": [
        [
          "checked",
          "Current switch status"
        ],
        [
          "loading",
          "Operation cannot be repeated while saving"
        ],
        [
          "label",
          "Set Name"
        ],
        [
          "onChanged",
          "Toggle callback"
        ]
      ]
    },
    "badge": {
      "desc": "Indicate a quantity, status, or a new change in a very small space.",
      "usage": "The count badge only shows truly unread messages; it displays 99+ when the count exceeds 99 and disappears immediately after deletion/reading.",
      "variants": "Number · Dot · Text · With Icon",
      "states": "Default · Hidden · Exceeds Limit · Disabled",
      "a11y": [
        "Provide an `aria-label` when the badge is a graphic, such as \"3 unread.\"",
        "Do not use a red dot to indicate a hazardous condition that requires action."
      ],
      "props": [
        [
          "count",
          "Number to display"
        ],
        [
          "label",
          "Text or status label"
        ],
        [
          "tone",
          "neutral / accent / success / warning / danger"
        ]
      ]
    },
    "tabs": {
      "desc": "Switch between several similar views within the same context; content differences do not require leaving the current page.",
      "usage": "3–5 short tabs; use noun phrases for tab names, not long sentences. Updates to the content and tabs should be synchronized.",
      "variants": "Underline · Pill · With Icon",
      "states": "Current · Hover · Focus · Disabled · Overflow Horizontal Scroll",
      "a11y": [
        "Use tablist / tab / tabpanel semantics; ←→ to switch tabs, Home / End to jump to the boundaries.",
        "Disabled tabs should be kept in order and the reason explained."
      ],
      "props": [
        [
          "value",
          "Current tab index or value"
        ],
        [
          "children",
          "Tab content collection"
        ],
        [
          "onChange",
          "Switch callback"
        ]
      ]
    },
    "toast": {
      "desc": "Briefly display feedback related to the action just performed, without interrupting the user's next step.",
      "usage": "The text should state the result, not empty phrases like \"Operation successful.\" When there is an undo option, include it in the toast. Only one should be displayed at a time.",
      "variants": "Success · Normal · Error · With Action",
      "states": "Enter · Stay · Can be closed · Exit",
      "a11y": [
        "Announce via aria-live=polite; critical errors should also have a persistent prompt.",
        "It can be closed with an animation, but the timer cannot be so short that it cannot be read in full; the timer pauses when hovering/focusing."
      ],
      "props": [
        [
          "message",
          "Short feedback text"
        ],
        [
          "tone",
          "info / success / danger"
        ],
        [
          "action",
          "Optional actions"
        ]
      ]
    }
  }
};
