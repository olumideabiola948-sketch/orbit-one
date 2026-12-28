// shown only when WebGL is unavailable; the sections still work without the 3D phone
export default function PhoneFallback() {
  return (
    <div className="scene scene--fallback" aria-hidden="true">
      <div className="css-phone">
        <div className="css-phone__screen">
          <span>ORBIT</span>
        </div>
      </div>
    </div>
  );
}