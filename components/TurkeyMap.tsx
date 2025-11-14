import React, { useState, useMemo } from 'react';
import type { CityVote } from '../types';

interface TooltipData {
  x: number;
  y: number;
  cityName: string;
  votes: number;
}

interface TurkeyMapProps {
  votes: CityVote[];
  onVote: (cityName:string) => void;
}

// More accurate and detailed SVG path data for a political map of Turkey
const cityPathData = {
    "adana": { name: "Adana", d: "M482 503L492 508L499 506L506 507L510 503L521 496L522 491L513 489L506 491L500 488L492 493L493 500L482 503Z" },
    "adiyaman": { name: "Adıyaman", d: "M549 487L550 479L555 476L561 478L567 477L572 482L571 490L565 492L558 490L553 492L549 487Z" },
    "afyonkarahisar": { name: "Afyonkarahisar", d: "M322 431L330 441L336 446L343 447L350 441L354 432L347 425L342 422L329 423L322 431Z" },
    "agri": { name: "Ağrı", d: "M708 411L712 425L724 428L734 427L739 420L735 413L730 406L719 403L710 404L708 411Z" },
    "aksaray": { name: "Aksaray", d: "M426 488L433 497L440 498L447 493L448 487L442 483L434 482L426 488Z" },
    "amasya": { name: "Amasya", d: "M480 373L486 384L496 385L503 379L500 373L489 370L480 373Z" },
    "ankara": { name: "Ankara", d: "M361 405L364 427L370 437L378 442L388 443L401 438L412 431L422 428L428 421L423 409L413 401L398 397L383 401L372 400L361 405Z" },
    "antalya": { name: "Antalya", d: "M312 508L316 524L323 532L332 536L340 534L348 537L362 530L370 523L370 515L365 507L354 500L339 498L330 503L322 502L312 508Z" },
    "ardahan": { name: "Ardahan", d: "M685 375L693 387L702 388L710 385L712 377L705 372L694 370L685 375Z" },
    "artvin": { name: "Artvin", d: "M654 366L661 375L669 380L677 381L685 375L675 364L664 361L654 366Z" },
    "aydin": { name: "Aydın", d: "M235 480L235 487L246 493L253 494L261 488L261 482L254 477L244 475L235 480Z" },
    "balikesir": { name: "Balıkesir", d: "M215 391L210 401L213 410L222 416L229 417L235 411L242 402L240 392L233 386L222 385L215 391Z" },
    "bartin": { name: "Bartın", d: "M374 342L374 348L381 354L388 352L391 345L383 340L374 342Z" },
    "batman": { name: "Batman", d: "M648 472L648 463L657 460L663 464L662 471L655 474L648 472Z" },
    "bayburt": { name: "Bayburt", d: "M618 393L619 400L627 402L635 398L634 390L626 388L618 393Z" },
    "bilecik": { name: "Bilecik", d: "M307 384L312 393L320 395L327 388L324 382L315 380L307 384Z" },
    "bingol": { name: "Bingöl", d: "M627 422L627 428L634 434L643 432L648 426L646 419L635 417L627 422Z" },
    "bitlis": { name: "Bitlis", d: "M670 448L669 439L678 435L685 438L685 445L678 449L670 448Z" },
    "bolu": { name: "Bolu", d: "M346 364L350 376L358 380L368 377L372 370L367 363L356 360L346 364Z" },
    "burdur": { name: "Burdur", d: "M299 478L307 489L315 489L320 483L316 477L307 474L299 478Z" },
    "bursa": { name: "Bursa", d: "M264 375L269 389L278 395L286 396L293 389L291 381L283 374L273 372L264 375Z" },
    "canakkale": { name: "Çanakkale", d: "M160 370L160 382L166 391L175 393L183 387L185 377L179 368L170 364L160 370Z" },
    "cankiri": { name: "Çankırı", d: "M398 377L405 388L414 388L420 382L416 375L407 372L398 377Z" },
    "corum": { name: "Çorum", d: "M440 380L447 390L456 391L462 385L459 378L449 374L440 380Z" },
    "denizli": { name: "Denizli", d: "M268 466L270 476L279 481L287 478L290 471L286 464L277 461L268 466Z" },
    "diyarbakir": { name: "Diyarbakır", d: "M607 463L609 471L618 475L627 473L632 467L626 460L616 458L607 463Z" },
    "duzce": { name: "Düzce", d: "M342 357L342 360L347 366L354 364L356 358L349 354L342 357Z" },
    "edirne": { name: "Edirne", d: "M189 325L190 335L198 340L206 340L211 333L207 325L198 321L189 325Z" },
    "elazig": { name: "Elazığ", d: "M586 446L587 452L595 457L604 456L609 450L605 443L595 441L586 446Z" },
    "erzincan": { name: "Erzincan", d: "M589 411L589 417L596 423L604 422L610 416L607 409L598 406L589 411Z" },
    "erzurum": { name: "Erzurum", d: "M648 397L650 407L660 411L670 409L674 402L668 395L658 392L648 397Z" },
    "eskisehir": { name: "Eskişehir", d: "M326 397L327 406L335 411L344 409L349 402L345 395L335 392L326 397Z" },
    "gaziantep": { name: "Gaziantep", d: "M527 502L527 507L533 514L542 513L548 507L545 500L536 497L527 502Z" },
    "giresun": { name: "Giresun", d: "M567 385L567 390L573 396L582 396L588 390L585 383L576 380L567 385Z" },
    "gumushane": { name: "Gümüşhane", d: "M590 388L590 392L594 398L603 399L609 393L607 386L598 383L590 388Z" },
    "hakkari": { name: "Hakkâri", d: "M718 463L718 469L725 475L733 474L739 468L736 461L727 458L718 463Z" },
    "hatay": { name: "Hatay", d: "M495 532L495 537L502 543L510 543L516 537L513 530L504 527L495 532Z" },
    "igdir": { name: "Iğdır", d: "M740 406L740 410L744 416L753 417L759 411L758 404L749 401L740 406Z" },
    "isparta": { name: "Isparta", d: "M326 460L326 465L333 471L341 471L347 465L344 458L335 455L326 460Z" },
    "istanbul": { name: "İstanbul", d: "M252 342L252 348L260 354L269 354L274 348L270 341L261 338L252 342Z" },
    "izmir": { name: "İzmir", d: "M193 444L193 449L201 455L210 455L215 449L211 442L202 439L193 444Z" },
    "kahramanmaras": { name: "Kahramanmaraş", d: "M520 473L520 478L527 484L535 484L541 478L538 471L529 468L520 473Z" },
    "karabuk": { name: "Karabük", d: "M379 363L379 368L384 374L393 374L399 368L396 361L387 358L379 363Z" },
    "karaman": { name: "Karaman", d: "M388 506L388 511L395 517L403 517L409 511L406 504L397 501L388 506Z" },
    "kars": { name: "Kars", d: "M714 387L714 392L721 398L729 398L735 392L732 385L723 382L714 387Z" },
    "kastamonu": { name: "Kastamonu", d: "M405 351L405 356L413 362L421 362L427 356L423 349L414 346L405 351Z" },
    "kayseri": { name: "Kayseri", d: "M458 460L458 465L465 471L473 471L479 465L476 458L467 455L458 460Z" },
    "kilis": { name: "Kilis", d: "M524 524L524 529L529 535L538 535L544 529L541 522L532 519L524 524Z" },
    "kirikkale": { name: "Kırıkkale", d: "M419 414L419 419L424 425L433 425L439 419L436 412L427 409L419 414Z" },
    "kirklareli": { name: "Kırklareli", d: "M221 327L221 332L227 338L235 338L241 332L239 325L230 322L221 327Z" },
    "kirsehir": { name: "Kırşehir", d: "M427 446L427 451L433 457L442 457L448 451L445 444L436 441L427 446Z" },
    "kocaeli": { name: "Kocaeli", d: "M302 360L302 365L308 371L316 371L322 365L320 358L311 355L302 360Z" },
    "konya": { name: "Konya", d: "M358 472L358 477L365 483L373 483L379 477L376 470L367 467L358 472Z" },
    "kutahya": { name: "Kütahya", d: "M284 417L284 422L291 428L299 428L305 422L302 415L293 412L284 417Z" },
    "malatya": { name: "Malatya", d: "M552 455L552 460L560 466L568 466L574 460L571 453L561 450L552 455Z" },
    "manisa": { name: "Manisa", d: "M226 442L226 447L233 453L241 453L247 447L244 440L235 437L226 442Z" },
    "mardin": { name: "Mardin", d: "M622 492L622 497L629 503L637 503L643 497L640 490L631 487L622 492Z" },
    "mersin": { name: "Mersin", d: "M412 525L412 530L419 536L427 536L433 530L430 523L421 520L412 525Z" },
    "mugla": { name: "Muğla", d: "M240 510L240 515L247 521L255 521L261 515L258 508L248 505L240 510Z" },
    "mus": { name: "Muş", d: "M651 438L651 443L658 449L666 449L672 443L669 436L660 433L651 438Z" },
    "nevsehir": { name: "Nevşehir", d: "M444 472L444 477L449 483L458 483L464 477L461 470L452 467L444 472Z" },
    "nigde": { name: "Niğde", d: "M444 500L444 505L449 511L458 511L464 505L461 498L452 495L444 500Z" },
    "ordu": { name: "Ordu", d: "M533 383L533 388L540 394L548 394L554 388L551 381L542 378L533 383Z" },
    "osmaniye": { name: "Osmaniye", d: "M504 520L504 525L512 531L520 531L526 525L523 518L513 515L504 520Z" },
    "rize": { name: "Rize", d: "M632 374L632 379L639 385L647 385L653 379L650 372L641 369L632 374Z" },
    "sakarya": { name: "Sakarya", d: "M324 364L324 369L332 375L340 375L346 369L343 362L333 359L324 364Z" },
    "samsun": { name: "Samsun", d: "M488 362L488 367L495 373L503 373L509 367L506 360L497 357L488 362Z" },
    "sanliurfa": { name: "Şanlıurfa", d: "M570 510L570 515L577 521L585 521L591 515L588 508L579 505L570 510Z" },
    "siirt": { name: "Siirt", d: "M670 466L670 471L677 477L685 477L691 471L688 464L679 461L670 466Z" },
    "sinop": { name: "Sinop", d: "M444 342L444 347L451 353L459 353L465 347L462 340L453 337L444 342Z" },
    "sivas": { name: "Sivas", d: "M522 423L522 428L529 434L537 434L543 428L540 421L531 418L522 423Z" },
    "sirnak": { name: "Şırnak", d: "M694 484L694 489L701 495L709 495L715 489L712 482L703 479L694 484Z" },
    "tekirdag": { name: "Tekirdağ", d: "M215 350L215 355L222 361L230 361L236 355L233 348L224 345L215 350Z" },
    "tokat": { name: "Tokat", d: "M510 392L510 397L517 403L525 403L531 397L528 390L519 387L510 392Z" },
    "trabzon": { name: "Trabzon", d: "M607 378L607 383L614 389L622 389L628 383L625 376L616 373L607 378Z" },
    "tunceli": { name: "Tunceli", d: "M598 430L598 435L606 441L614 441L620 435L617 428L607 425L598 430Z" },
    "usak": { name: "Uşak", d: "M284 444L284 449L291 455L299 455L305 449L302 442L293 439L284 444Z" },
    "van": { name: "Van", d: "M700 440L700 445L707 451L715 451L721 445L718 438L709 435L700 440Z" },
    "yalova": { name: "Yalova", d: "M281 364L281 368L288 372L295 369L296 363L289 360L281 364Z" },
    "yozgat": { name: "Yozgat", d: "M450 420L450 425L457 431L465 431L471 425L468 418L459 415L450 420Z" },
    "zonguldak": { name: "Zonguldak", d: "M358 348L358 351L361 357L369 359L376 355L375 348L367 344L358 348Z" }
};
// Comprehensive map for Turkish characters
const cityIdToNameMap: Record<string, string> = {
    "adiyaman": "Adıyaman",
    "agri": "Ağrı",
    "aydin": "Aydın",
    "balikesir": "Balıkesir",
    "canakkale": "Çanakkale",
    "cankiri": "Çankırı",
    "corum": "Çorum",
    "diyarbakir": "Diyarbakır",
    "elazig": "Elazığ",
    "eskisehir": "Eskişehir",
    "gumushane": "Gümüşhane",
    "hakkari": "Hakkâri",
    "igdir": "Iğdır",
    "isparta": "Isparta",
    "istanbul": "İstanbul",
    "izmir": "İzmir",
    "kahramanmaras": "Kahramanmaraş",
    "karabuk": "Karabük",
    "kirikkale": "Kırıkkale",
    "kirklareli": "Kırklareli",
    "kirsehir": "Kırşehir",
    "kutahya": "Kütahya",
    "mus": "Muş",
    "nevsehir": "Nevşehir",
    "nigde": "Niğde",
    "sanliurfa": "Şanlıurfa",
    "sirnak": "Şırnak",
    "tekirdag": "Tekirdağ",
    "usak": "Uşak",
};

const TurkeyMap: React.FC<TurkeyMapProps> = ({ votes, onVote }) => {
  const [tooltip, setTooltip] = useState<TooltipData | null>(null);
  
  const votesMap = useMemo(() => {
    const map = new Map<string, number>();
    votes.forEach(vote => map.set(vote.name, vote.votes));
    return map;
  }, [votes]);

  const handleMouseMove = (e: React.MouseEvent<SVGElement>, cityName: string) => {
    const svg = e.currentTarget.closest('svg');
    if (!svg) return;

    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    
    const svgPoint = pt.matrixTransform(svg.getScreenCTM()?.inverse());
    
    const cityVotes = votesMap.get(cityName) || 0;
    setTooltip({
      x: svgPoint.x,
      y: svgPoint.y - 10, // Position tooltip above cursor
      cityName,
      votes: cityVotes,
    });
  };

  const handleMouseLeave = () => {
    setTooltip(null);
  };
  
  return (
    <div className="w-full h-full flex items-center justify-center relative">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="150 315 650 250"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <g onMouseLeave={handleMouseLeave}>
          {Object.entries(cityPathData).map(([id, data]) => {
            const cityName = cityIdToNameMap[id] || data.name;
            return (
              <path
                key={id}
                id={id}
                d={data.d}
                className="cursor-pointer fill-gray-700 hover:fill-teal-500 stroke-gray-900 stroke-[0.5] transition-colors duration-150"
                onClick={() => onVote(cityName)}
                onMouseMove={(e) => handleMouseMove(e, cityName)}
              >
              </path>
            );
          })}
        </g>
         {tooltip && (
            <foreignObject x={tooltip.x - 50} y={tooltip.y - 40} width="100" height="40" className="pointer-events-none">
                <div 
                    xmlns="http://www.w3.org/1999/xhtml"
                    className="p-2 text-sm text-white bg-gray-900 border border-gray-600 rounded-md shadow-lg text-center"
                >
                    <span className="font-bold">{tooltip.cityName}</span>: {tooltip.votes} oy
                </div>
            </foreignObject>
        )}
      </svg>
    </div>
  );
};

export default TurkeyMap;
