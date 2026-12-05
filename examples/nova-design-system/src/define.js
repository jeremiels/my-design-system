/** Registers Nova's catalog under the `nova-` prefix. */
import { Alert, Button, Modal } from "@unicorne/components";
import { nova } from "./index.js";

// A modal registers its close button, its icon and the button's spinner.
await nova.define(Button, Alert, Modal);
