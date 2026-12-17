# fsm-harness-widgets

Display code for the widgets of the FSM engagement harness (fsm-harness plugin): the thread board, review, rescue alert, bootstrap progress and sync choice.

In chat, the harness sends only the widget's data and a script tag that loads one of these files through jsDelivr, so each widget costs a few hundred characters of context instead of the whole template.

- These files hold layout and button code only. No client data is stored here; the data is passed in each chat.
- Built from the plugin's bundled templates by `tools/build-widgets.ps1`. Don't edit them by hand.
- Each harness release gets a tag (`v0.4.0`), and the plugin loads that tag, so a published release never changes under a running chat.
