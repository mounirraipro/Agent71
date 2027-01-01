import { ArrowRight, ChevronDown } from 'lucide-react'
import { DemoLink, InfoHeader, InfoFooter } from './InfoPageChrome'
import { useI18n } from './i18n'
import { PriceAnswer } from './Answers'
import fr from './fr.json'
import ProductCapture from './ProductCapture'
import GuideExample from './GuideExample'
import { plans } from './plans'

// The guide data contains plain text, emphasis and local links only.
function inline(line) {
  line = line.replace(/\{(Pro|Essentiel|Business|Apex)Users\}/g,(_,name)=>plans[name].users)
  return line.split(/(\*\*.+?\*\*|\[.+?\]\(\/[\w/-]+\))/g).map((part,i)=>{
    if(part.startsWith('**')) return <strong key={i}>{part.slice(2,-2)}</strong>
    const link=part.match(/^\[(.+)\]\((\/[\w/-]+)\)$/)
    return link?<a key={i} href={link[2]}>{link[1]}</a>:part
  })
}
function Block({text}) {
  const lines=text.split('\n')
  if(text.startsWith('|')) {
    const [headers,,...rows]=lines.map(line=>line.split('|').slice(1,-1).map(cell=>cell.trim()))
    return <div className={'guide-table'+(headers[0].includes("accès")?' access-table':'')} tabIndex={0}><table>
      <thead><tr>{headers.map(label=><th scope="col" key={label}>{label}</th>)}</tr></thead>
      <tbody>{rows.map(([title,...row])=><tr key={title}><th scope="row">{inline(title)}</th>
        {row.map((value,i)=><td key={i} data-label={headers[i+1]}>{inline(value)}</td>)}</tr>)}</tbody>
    </table></div>
  }
  if(/^(-|\d+\.) /.test(text)){
    const List=text.startsWith('-')?'ul':'ol'
    return <List>{lines.map((line,i)=><li key={i}>{inline(line.replace(/^(-|\d+\.) /,''))}</li>)}</List>
  }
  return <p>{inline(text)}</p>
}
const examples=['delivery','due','ticket','quote','invoices','flow','review','room']
export default function Guide({route,article}) {
  const {language,t}=useI18n()
  const {kind,index}=route
  const copy=article || t[kind]
  const cabinet=kind==='cabinets'
  const related=article?.related || (cabinet
    ? ['['+t.guideLabels[6]+'](/erp-cabinets-comptables)','['+t.catalog.mandate[0]+'](/features/mandate)']
    : ['['+t.catalog.data[0]+'](/features/data)','['+t.getStarted+'](/start)'])
  const demo=<DemoLink family={cabinet?'cabinet':undefined}/>
  return <>
    <InfoHeader/>
    <main id="main" tabIndex="-1" className="guide-page">
      <article lang={article?'fr':language} dir={article?'ltr':undefined}>
        <header className="guide-top">
          <div className="measure">
            <div><p className="kicker">{article?fr.guideLabels[index]:t.betaLabel}</p>
              <h1>{copy.heading}</h1><p>{copy.intro}</p>{demo}
            </div>
            {article?<div className={'guide-visual tone-'+index%4}>
              {article.example?<GuideExample example={article.example} index={index}/>:<ProductCapture view={examples[index]} priority/>}
            </div>:<img src={cabinet?'/art/accounts.webp':'/art/archive.webp'} width="623" height="623" alt=""/>}
          </div>
        </header>
        <div className="reading-layout measure">
          <aside><nav aria-label={article?fr.contents:t.contents}>
            <strong>{article?fr.contents:t.contents}</strong>
            {copy.sections.map(([title],i)=><a href={'#part-'+i} key={i}>{title}</a>)}
            {article && <a href="#faq">{fr.faq}</a>}
          </nav></aside>
          <div className="guide-body">
            {copy.sections.map(([title,blocks],i)=>
              <section key={i} id={'part-'+i} tabIndex="-1">
                <h2>{title}</h2>{blocks.map((text,b)=><Block text={text} key={b}/>)}
              </section>)}
            {article?.example && <div className="article-ui">
              <ProductCapture view={examples[index]}/>
              <small>{fr.sourceNote}</small>
            </div>}
            {article && <section id="faq"><h2>{fr.faq}</h2>
              {article.faq.map(([question,answer])=><details key={question}>
                <summary>{question}<ChevronDown/></summary>
                <p>{answer==='@prices'?<PriceAnswer language="fr" t={fr}/>:inline(answer)}</p>
              </details>)}
            </section>}
            <section><h2>{article?fr.readAlso:t.readAlso}</h2>
              <div className="reading-links">{related.map(line=>
                <div key={line}>{inline(line)}<ArrowRight aria-hidden="true"/></div>)}</div>
            </section>
            <div className="guide-end">{copy.cta && <p>{copy.cta}</p>}{demo}</div>
          </div>
        </div>
      </article>
    </main>
    <InfoFooter/>
  </>
}
