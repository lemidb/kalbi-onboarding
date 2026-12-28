import { useImperativeHandle, useRef } from "react";
import { AppButton, ExtensionButton } from "./GetButtons.jsx";
import FirstGoal from "./FirstGoal.jsx";

function leadFor(got) {
  if (!got.app) return "The Chrome Web Store opened in a new tab. The extension needs Kalbi for Windows too, so download that next.";
  if (got.ext) return "You have the app and the extension. Now decide what your next five minutes are for.";
  return "Kalbi is downloading. While it does, decide what your next five minutes are for.";
}

/* After a download: turn the click into a first goal. */
export default function Thanks({ ref, got }) {
  const dialog = useRef(null);
  const title = useRef(null);

  useImperativeHandle(ref, () => ({
    open() {
      if (dialog.current.open) return;
      dialog.current.showModal();
      dialog.current.scrollTop = 0;
      title.current.focus({ preventScroll: true });
    },
  }), []);

  return (
    <dialog className="thanks on-ember" ref={dialog} aria-labelledby="thanks-title">
      <div className="thanks-inner">
        <button className="thanks-close" type="button" onClick={() => dialog.current.close()}>Close</button>
        <div className="thanks-main">
          <h2 id="thanks-title" tabIndex={-1} ref={title}>You came back.</h2>
          <p className="lead">{got.app || got.ext ? leadFor(got) : ""}</p>
          <FirstGoal />
        </div>
        <ol className="thanks-steps">
          <li><h3>Open Kalbi</h3><p>Run <strong>Kalbi-Windows-x64.exe</strong> from your downloads. If Windows says it protected your PC, choose <strong>More info</strong>, then <strong>Run anyway</strong>; the beta isn't code-signed yet.</p><AppButton quiet>{got.app ? "Download again" : "Download for Windows"}</AppButton></li>
          <li><h3>Connect Chrome</h3><p>Add the extension and pin it. It lets Kalbi see which tab you're on.</p><ExtensionButton>{got.ext ? "Open the store again" : "Add to Chrome"}</ExtensionButton></li>
          <li><h3>Keep your word</h3><p>Paste your goal into Kalbi and start the <strong>5-min Micro-Sprint</strong>. Tick <strong>Desktop focus checks</strong> if you want it to check your apps as well as your tabs.</p></li>
        </ol>
      </div>
    </dialog>
  );
}
