import { Search } from "lucide-react";
import WindowControls from "../components/WindowControls";
import WindowWrapper from "../HOC/WindowWrapper";
import useLocationStore from "../store/location";
import { locations } from "../constants";
import clsx from "clsx";
import useWindowStore from "../store/Window";

function Finder() {
  const { openWindow } = useWindowStore();
  const { activeLocation, setActiveLocation } = useLocationStore();
  const openItem = (item) => {
    if (item.fileType === "pdf") openWindow("resume");
    if (item.kind === "folder") return setActiveLocation(item);
    if (["url", "fig"].includes(item.fileType) && item.href)
      return window.open(item.href, "_blank");
    if (item.fileType === "txt") {
      return openWindow("txtfile", item);
    }
    if (item.fileType === "img") {
      console.log(item);
      return openWindow("imgfile", item);
    }
  };

  const renderList = (name, items) => (
    <div>
      <h3>{name}</h3>
      <ul>
        {items.map((item) => (
          <li
            key={item.id}
            className={clsx(
              item.id === activeLocation.id ? "active" : "not-active",
            )}
            onClick={() => setActiveLocation(item)}
          >
            <img src={item.icon} alt={item.name} className="w-4" />
            <p className="text-sm font-medium truncate">{item.name}</p>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <>
      <div id="window-header">
        <WindowControls target="finder" />
        <Search className="icon" />
      </div>

      <div className="bg-white flex h-full">
        <div className="sidebar">
          <ul>{renderList("Favourites", Object.values(locations))}</ul>
          <ul>{renderList("Work", locations.work.children)}</ul>
        </div>
        <ul className="content">
          {activeLocation?.children.map((item) => (
            <li
              key={item.id}
              className={item.position}
              onClick={() => openItem(item)}
            >
              <img src={item.icon} alt={item.name} />
              <p>{item.name}</p>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

const FinderWindow = WindowWrapper(Finder, "finder");

export default FinderWindow;
