import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "./leaflet.css";
import L from "leaflet";

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require("leaflet/dist/images/marker-icon-2x.png"),
  iconUrl: require("leaflet/dist/images/marker-icon.png"),
  shadowUrl: require("leaflet/dist/images/marker-shadow.png"),
});

export default function MapComponent() {
  const position = [-37.848, -58.255]; // Balcarce

  return (
    <div className="map-wrapper">
      <MapContainer center={position} zoom={12} scrollWheelZoom={false} style={{ width: "100%", height: "100%" }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            <strong>Balcarce</strong> <br />
            Provincia de Buenos Aires, Argentina.
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

