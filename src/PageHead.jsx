import { Blob } from './Shapes.jsx'

export default function PageHead({ title, image, position = '50% 30%', children }) {
  return (
    <section className={`page-head grad ${image ? '' : 'compact'}`}>
      <div className="wrap">
        <div className="page-title">
          <h1>{title}</h1>
          {children}
        </div>
        {image && <Blob><img src={image} alt="" style={{ objectPosition: position }} fetchPriority="high" /></Blob>}
      </div>
    </section>
  )
}
