import svgPaths from "./svg-gge93ucjfe";
import imgImageJoaoSilva from "figma:asset/7fb804ad9f9f445592d34cf5486e4352559dbd60.png";
import imgImagePrimeiraConsulta from "figma:asset/321214a691bc9c0d3a6fd1fc671fce4f24c731b0.png";
import imgImageDraAnaSilva from "figma:asset/bf09a53579d6ed88b88b1a1983985948288c8bd2.png";
import imgImageDrCarlosMendes from "figma:asset/f82b14be2aacff6cfbb9222473e2fe88e0e3e08b.png";
import imgImageDraMariaSantos from "figma:asset/bdd76fa36d6cf02d57b881b40e33c601b78abbcf.png";

function Paragraph() {
  return (
    <div className="absolute h-[19.998px] left-0 top-0 w-[220.588px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#64748b] text-[14px] top-[0.21px] tracking-[-0.3044px]">Boa noite,</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute h-[35.994px] left-0 top-[21.98px] w-[220.588px]" data-name="Heading 1">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[36px] left-0 not-italic text-[#0f172a] text-[28px] top-[0.21px] tracking-[-0.2332px]">João 👋</p>
    </div>
  );
}

function Paragraph1() {
  return (
    <div className="absolute h-[19.998px] left-0 top-[61.96px] w-[220.588px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[20px] left-0 not-italic text-[#64748b] text-[14px] top-[0.21px] tracking-[-0.1504px]">Como você está se sentindo hoje?</p>
    </div>
  );
}

function Container1() {
  return (
    <div className="absolute h-[81.958px] left-[103.98px] top-0 w-[220.588px]" data-name="Container">
      <Paragraph />
      <Heading />
      <Paragraph1 />
    </div>
  );
}

function ImageJoaoSilva() {
  return (
    <div className="absolute left-0 rounded-[40553800px] shadow-[0px_0px_0px_4px_white,0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] size-[79.994px] top-0" data-name="Image (João Silva)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40553800px]">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[40553800px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[40553800px] size-full" src={imgImageJoaoSilva} />
      </div>
    </div>
  );
}

function Container3() {
  return <div className="absolute bg-[#10b981] border-[2.417px] border-solid border-white left-[63.98px] rounded-[40553800px] size-[19.998px] top-[63.98px]" data-name="Container" />;
}

function Container2() {
  return (
    <div className="absolute left-0 size-[79.994px] top-[0.98px]" data-name="Container">
      <ImageJoaoSilva />
      <Container3 />
    </div>
  );
}

function Container() {
  return (
    <div className="h-[81.958px] relative shrink-0 w-full" data-name="Container">
      <Container1 />
      <Container2 />
    </div>
  );
}

function Container5() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] left-[1208.01px] rounded-[40553800px] size-[159.988px] top-[-31.99px]" data-name="Container" />;
}

function Container6() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] left-[1144.01px] rounded-[40553800px] size-[127.998px] top-[243.85px]" data-name="Container" />;
}

function ImagePrimeiraConsulta() {
  return (
    <div className="absolute h-[324px] left-[-0.03px] opacity-70 top-[0.07px] w-[1336px]" data-name="Image (Primeira consulta)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgImagePrimeiraConsulta} />
        <div className="absolute bg-gradient-to-r from-[rgba(0,0,0,0.5)] inset-0 to-[rgba(0,0,0,0)]" />
      </div>
    </div>
  );
}

function Icon() {
  return (
    <div className="absolute left-[11.99px] size-[13.993px] top-[7.97px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_637)" id="Icon">
          <path d={svgPaths.p19eeeb00} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d="M11.6611 1.74916V4.08137" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d="M12.8272 2.91527H10.495" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d="M2.33221 9.91191V11.078" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d="M2.91527 10.495H1.74916" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_637">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute h-[17.978px] left-[33.97px] top-[5.99px] w-[108.434px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[18px] left-0 not-italic text-[12px] text-white top-[0.21px] tracking-[0.3px] uppercase">Novo por aqui?</p>
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.2)] h-[29.951px] left-[31.99px] rounded-[40553800px] top-[31.99px] w-[154.398px]" data-name="Container">
      <Icon />
      <Text />
    </div>
  );
}

function Heading1() {
  return (
    <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[67.984px] leading-[34px] left-[31.99px] not-italic text-[26px] text-white top-[77.94px] tracking-[-0.3042px] w-[1052.046px]" data-name="Heading 2">
      <p className="absolute left-0 top-[0.21px]">Faça sua primeira</p>
      <p className="absolute left-0 top-[34.2px]">consulta online</p>
    </div>
  );
}

function Paragraph2() {
  return (
    <div className="absolute h-[66.001px] left-[31.99px] top-[157.91px] w-[299.996px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[22px] left-0 not-italic text-[14px] text-[rgba(255,255,255,0.85)] top-[0.42px] tracking-[-0.1504px] w-[270px] whitespace-pre-wrap">Conecte-se com psicólogos e psiquiatras especializados. Sua saúde mental merece cuidado.</p>
    </div>
  );
}

function Icon1() {
  return (
    <div className="absolute left-[168.84px] size-[15.995px] top-[13.99px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.995 15.995">
        <g id="Icon">
          <path d="M3.3323 7.99751H12.6627" id="Vector" stroke="var(--stroke-0, #059669)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
          <path d={svgPaths.p393bec0} id="Vector_2" stroke="var(--stroke-0, #059669)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white h-[43.982px] relative rounded-[12px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] shrink-0 w-[208.823px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[21px] left-[92.48px] not-italic text-[#059669] text-[14px] text-center top-[11.92px] tracking-[-0.1504px]">Buscar profissionais</p>
        <Icon1 />
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex h-[43.982px] items-center left-[31.99px] top-[247.89px] w-[1052.046px]" data-name="Container">
      <Button />
    </div>
  );
}

function Container8() {
  return (
    <div className="absolute h-[323.866px] left-0 top-0 w-[1116.026px]" data-name="Container">
      <Container9 />
      <Heading1 />
      <Paragraph2 />
      <Container10 />
    </div>
  );
}

function Container7() {
  return (
    <div className="absolute h-[323.866px] left-0 top-0 w-[1336.009px]" data-name="Container">
      <ImagePrimeiraConsulta />
      <Container8 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[15.995px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.995 15.995">
        <g id="Icon">
          <path d={svgPaths.p1f44a140} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
          <path d={svgPaths.p35d35d80} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.2)] content-stretch flex items-center justify-center left-[1288.02px] pr-[0.019px] rounded-[40553800px] size-[31.99px] top-[16px]" data-name="Button">
      <Icon2 />
    </div>
  );
}

function Container4() {
  return (
    <div className="bg-gradient-to-b from-[#059669] h-[323.866px] overflow-clip relative rounded-[20px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)] shrink-0 to-[#34d399] via-1/2 via-[#10b981] w-full" data-name="Container">
      <Container5 />
      <Container6 />
      <Container7 />
      <Button1 />
    </div>
  );
}

function TextInput() {
  return (
    <div className="absolute bg-white h-[59.995px] left-0 rounded-[16px] top-0 w-[1336.009px]" data-name="Text Input">
      <div className="content-stretch flex items-center overflow-clip pl-[56px] pr-[24px] relative rounded-[inherit] size-full">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[#94a3b8] text-[15px] tracking-[-0.2344px]">Buscar por especialidade, nome...</p>
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[1.209px] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Icon3() {
  return (
    <div className="absolute left-[23.98px] size-[19.998px] top-[19.99px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g id="Icon">
          <path d={svgPaths.p2fb4fe80} id="Vector" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p31189500} id="Vector_2" stroke="var(--stroke-0, #94A3B8)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
      </svg>
    </div>
  );
}

function Icon4() {
  return (
    <div className="absolute left-[65.94px] size-[13.993px] top-[10.99px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g id="Icon">
          <path d={svgPaths.pce2cb80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
      </svg>
    </div>
  );
}

function Button2() {
  return (
    <div className="absolute bg-[#10b981] h-[35.994px] left-[1224.08px] rounded-[10px] top-[11.99px] w-[95.932px]" data-name="Button">
      <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[37.99px] not-italic text-[13px] text-center text-white top-[9.67px] tracking-[-0.0762px]">Buscar</p>
      <Icon4 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[59.995px] relative shrink-0 w-full" data-name="Container">
      <TextInput />
      <Icon3 />
      <Button2 />
    </div>
  );
}

function Icon5() {
  return (
    <div className="relative shrink-0 size-[19.998px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g clipPath="url(#clip0_16_616)" id="Icon">
          <path d={svgPaths.p14654e00} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M16.6654 2.49981V5.8329" id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M18.332 4.16635H14.9989" id="Vector_3" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M3.33308 14.1656V15.8321" id="Vector_4" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M4.16635 14.9989H2.49981" id="Vector_5" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
        <defs>
          <clipPath id="clip0_16_616">
            <rect fill="white" height="19.9985" width="19.9985" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Heading2() {
  return (
    <div className="flex-[1_0_0] h-[28.005px] min-h-px min-w-px relative" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[28px] left-0 not-italic text-[#0f172a] text-[20px] top-[0.42px] tracking-[-0.8892px]">Profissionais em Evidência</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[28.005px] relative shrink-0 w-[260.207px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[7.988px] items-center relative size-full">
        <Icon5 />
        <Heading2 />
      </div>
    </div>
  );
}

function Icon6() {
  return (
    <div className="absolute left-[64.72px] size-[15.995px] top-[1.74px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15.995 15.995">
        <g id="Icon">
          <path d={svgPaths.p33110a60} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.33292" />
        </g>
      </svg>
    </div>
  );
}

function Button3() {
  return (
    <div className="h-[19.489px] relative shrink-0 w-[80.712px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[30.5px] not-italic text-[#10b981] text-[13px] text-center top-[1.42px] tracking-[-0.0762px]">Ver todos</p>
        <Icon6 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex h-[28.005px] items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container14 />
      <Button3 />
    </div>
  );
}

function Heading3() {
  return (
    <div className="absolute h-[22px] left-0 top-[3.98px] w-[301.62px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] left-0 not-italic text-[#0f172a] text-[15px] top-[-0.79px] tracking-[-0.5344px]">Dra. Ana Silva</p>
    </div>
  );
}

function Paragraph3() {
  return (
    <div className="absolute h-[17.997px] left-0 top-[27.97px] w-[301.62px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#64748b] text-[13px] top-[0.21px] tracking-[-0.0762px]">Psicóloga Clínica</p>
    </div>
  );
}

function Icon7() {
  return (
    <div className="relative shrink-0 size-[13.993px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_585)" id="Icon">
          <path d={svgPaths.p159c2e80} fill="var(--fill-0, #FBBF24)" id="Vector" stroke="var(--stroke-0, #FBBF24)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_585">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text1() {
  return (
    <div className="h-[19.489px] relative shrink-0 w-[20.659px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#0f172a] text-[13px] top-[1.42px] tracking-[-0.0762px]">4.9</p>
      </div>
    </div>
  );
}

function Text2() {
  return (
    <div className="h-[17.978px] relative shrink-0 w-[28.817px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[0.21px]">(127)</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="absolute content-stretch flex gap-[3.985px] h-[19.489px] items-center left-0 top-[53.95px] w-[301.62px]" data-name="Container">
      <Icon7 />
      <Text1 />
      <Text2 />
    </div>
  );
}

function Container18() {
  return (
    <div className="absolute h-[73.441px] left-[79.99px] top-0 w-[301.62px]" data-name="Container">
      <Heading3 />
      <Paragraph3 />
      <Container19 />
    </div>
  );
}

function ImageDraAnaSilva() {
  return (
    <div className="absolute left-0 rounded-[40553800px] shadow-[0px_0px_0px_4px_#f1f5f9,0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] size-[63.999px] top-0" data-name="Image (Dra. Ana Silva)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40553800px]">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[40553800px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[40553800px] size-full" src={imgImageDraAnaSilva} />
      </div>
    </div>
  );
}

function Container21() {
  return <div className="absolute bg-[#10b981] border-[2.417px] border-solid border-white left-[47.99px] rounded-[40553800px] size-[19.998px] top-[47.98px]" data-name="Container" />;
}

function Container20() {
  return (
    <div className="absolute left-0 size-[63.999px] top-0" data-name="Container">
      <ImageDraAnaSilva />
      <Container21 />
    </div>
  );
}

function Container17() {
  return (
    <div className="absolute h-[73.441px] left-[23.98px] top-[23.98px] w-[381.614px]" data-name="Container">
      <Container18 />
      <Container20 />
    </div>
  );
}

function Text3() {
  return (
    <div className="bg-[#d1fae5] h-[28.459px] relative rounded-[40553800px] shrink-0 w-[144.427px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[10px] py-[6px] relative size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[#10b981] text-[11px] tracking-[0.0645px]">12 anos de experiência</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="absolute content-stretch flex h-[28.459px] items-center left-[23.98px] top-[113.42px] w-[381.614px]" data-name="Container">
      <Text3 />
    </div>
  );
}

function Icon8() {
  return (
    <div className="absolute left-[11.99px] size-[13.993px] top-[7.97px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_600)" id="Icon">
          <path d={svgPaths.p2147dd00} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d={svgPaths.p26c53900} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_600">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container23() {
  return (
    <div className="absolute bg-[#f8fafc] h-[29.951px] left-[23.98px] rounded-[10px] top-[153.87px] w-[381.614px]" data-name="Container">
      <Icon8 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[31.97px] not-italic text-[#475569] text-[12px] top-[6.19px]">São Paulo, SP</p>
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-0 rounded-[12px] top-0 w-[43.188px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">TCC</p>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-[49.17px] rounded-[12px] top-0 w-[77.633px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">Ansiedade</p>
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-[132.79px] rounded-[12px] top-0 w-[78.219px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">Depressão</p>
    </div>
  );
}

function Container24() {
  return (
    <div className="absolute h-[24.455px] left-[23.98px] top-[195.81px] w-[381.614px]" data-name="Container">
      <Text4 />
      <Text5 />
      <Text6 />
    </div>
  );
}

function Paragraph4() {
  return (
    <div className="h-[15.013px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] left-0 not-italic text-[#64748b] text-[10px] top-[0.21px] tracking-[0.3672px] uppercase">A partir de</p>
    </div>
  );
}

function Paragraph5() {
  return (
    <div className="h-[26.986px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.42px] tracking-[-0.4395px]">R$ 180</p>
    </div>
  );
}

function Container26() {
  return (
    <div className="h-[43.982px] relative shrink-0 w-[66.397px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.983px] items-start relative size-full">
        <Paragraph4 />
        <Paragraph5 />
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="bg-[#10b981] h-[39.997px] relative rounded-[10px] shrink-0 w-[90.343px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[45px] not-italic text-[13px] text-center text-white top-[11.67px] tracking-[-0.0762px]">Ver Perfil</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="absolute content-stretch flex h-[61.185px] items-center justify-between left-[23.98px] pt-[1.209px] top-[236.26px] w-[381.614px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[1.209px] inset-0 pointer-events-none" />
      <Container26 />
      <Button4 />
    </div>
  );
}

function Icon9() {
  return (
    <div className="relative shrink-0 size-[11.992px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9915 11.9915">
        <g clipPath="url(#clip0_16_630)" id="Icon">
          <path d={svgPaths.p37e8f580} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M9.99295 1.49894V3.49753" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M10.9922 2.49824H8.99366" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M1.99859 8.49401V9.49331" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M2.49824 8.99366H1.49894" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
        </g>
        <defs>
          <clipPath id="clip0_16_630">
            <rect fill="white" height="11.9915" width="11.9915" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text7() {
  return (
    <div className="h-[16.486px] relative shrink-0 w-[52.121px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.21px] tracking-[0.0645px]">Destaque</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="absolute bg-[#10b981] content-stretch flex gap-[5.986px] h-[28.459px] items-center left-[327.51px] pl-[9.99px] rounded-[40553800px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-[11.99px] w-[90.078px]" data-name="Container">
      <Icon9 />
      <Text7 />
    </div>
  );
}

function Container16() {
  return (
    <div className="absolute bg-white border-[#e2e8f0] border-[1.209px] border-solid h-[323.847px] left-0 rounded-[20px] top-0 w-[431.998px]" data-name="Container">
      <Container17 />
      <Container22 />
      <Container23 />
      <Container24 />
      <Container25 />
      <Container27 />
    </div>
  );
}

function Heading4() {
  return (
    <div className="absolute h-[22px] left-0 top-[3.98px] w-[301.62px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] left-0 not-italic text-[#0f172a] text-[15px] top-[-0.79px] tracking-[-0.5344px]">Dr. Carlos Mendes</p>
    </div>
  );
}

function Paragraph6() {
  return (
    <div className="absolute h-[17.997px] left-0 top-[27.97px] w-[301.62px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#64748b] text-[13px] top-[0.21px] tracking-[-0.0762px]">Psiquiatra</p>
    </div>
  );
}

function Icon10() {
  return (
    <div className="relative shrink-0 size-[13.993px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_585)" id="Icon">
          <path d={svgPaths.p159c2e80} fill="var(--fill-0, #FBBF24)" id="Vector" stroke="var(--stroke-0, #FBBF24)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_585">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text8() {
  return (
    <div className="h-[19.489px] relative shrink-0 w-[8.366px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#0f172a] text-[13px] top-[1.42px] tracking-[-0.0762px]">5</p>
      </div>
    </div>
  );
}

function Text9() {
  return (
    <div className="h-[17.978px] relative shrink-0 w-[31.499px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[0.21px]">(203)</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="absolute content-stretch flex gap-[3.985px] h-[19.489px] items-center left-0 top-[53.95px] w-[301.62px]" data-name="Container">
      <Icon10 />
      <Text8 />
      <Text9 />
    </div>
  );
}

function Container30() {
  return (
    <div className="absolute h-[73.441px] left-[79.99px] top-0 w-[301.62px]" data-name="Container">
      <Heading4 />
      <Paragraph6 />
      <Container31 />
    </div>
  );
}

function ImageDrCarlosMendes() {
  return (
    <div className="absolute left-0 rounded-[40553800px] shadow-[0px_0px_0px_4px_#f1f5f9,0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] size-[63.999px] top-0" data-name="Image (Dr. Carlos Mendes)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40553800px]">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[40553800px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[40553800px] size-full" src={imgImageDrCarlosMendes} />
      </div>
    </div>
  );
}

function Container33() {
  return <div className="absolute bg-[#10b981] border-[2.417px] border-solid border-white left-[47.99px] rounded-[40553800px] size-[19.998px] top-[47.98px]" data-name="Container" />;
}

function Container32() {
  return (
    <div className="absolute left-0 size-[63.999px] top-0" data-name="Container">
      <ImageDrCarlosMendes />
      <Container33 />
    </div>
  );
}

function Container29() {
  return (
    <div className="absolute h-[73.441px] left-[23.98px] top-[23.98px] w-[381.614px]" data-name="Container">
      <Container30 />
      <Container32 />
    </div>
  );
}

function Text10() {
  return (
    <div className="bg-[#d1fae5] h-[28.459px] relative rounded-[40553800px] shrink-0 w-[144.635px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[10px] py-[6px] relative size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[#10b981] text-[11px] tracking-[0.0645px]">15 anos de experiência</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="absolute content-stretch flex h-[28.459px] items-center left-[23.98px] top-[113.42px] w-[381.614px]" data-name="Container">
      <Text10 />
    </div>
  );
}

function Icon11() {
  return (
    <div className="absolute left-[11.99px] size-[13.993px] top-[7.97px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_600)" id="Icon">
          <path d={svgPaths.p2147dd00} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d={svgPaths.p26c53900} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_600">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container35() {
  return (
    <div className="absolute bg-[#f8fafc] h-[29.951px] left-[23.98px] rounded-[10px] top-[153.87px] w-[381.614px]" data-name="Container">
      <Icon11 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[31.97px] not-italic text-[#475569] text-[12px] top-[6.19px]">Rio de Janeiro, RJ</p>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-0 rounded-[12px] top-0 w-[78.219px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">Depressão</p>
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-[84.21px] rounded-[12px] top-0 w-[63.867px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">Burnout</p>
    </div>
  );
}

function Container36() {
  return (
    <div className="absolute h-[24.455px] left-[23.98px] top-[195.81px] w-[381.614px]" data-name="Container">
      <Text11 />
      <Text12 />
    </div>
  );
}

function Paragraph7() {
  return (
    <div className="h-[15.013px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] left-0 not-italic text-[#64748b] text-[10px] top-[0.21px] tracking-[0.3672px] uppercase">A partir de</p>
    </div>
  );
}

function Paragraph8() {
  return (
    <div className="h-[26.986px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.42px] tracking-[-0.4395px]">R$ 250</p>
    </div>
  );
}

function Container38() {
  return (
    <div className="h-[43.982px] relative shrink-0 w-[66.397px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.983px] items-start relative size-full">
        <Paragraph7 />
        <Paragraph8 />
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="bg-[#10b981] h-[39.997px] relative rounded-[10px] shrink-0 w-[90.343px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[44.99px] not-italic text-[13px] text-center text-white top-[11.67px] tracking-[-0.0762px]">Ver Perfil</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="absolute content-stretch flex h-[61.185px] items-center justify-between left-[23.98px] pt-[1.209px] top-[236.26px] w-[381.614px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[1.209px] inset-0 pointer-events-none" />
      <Container38 />
      <Button5 />
    </div>
  );
}

function Icon12() {
  return (
    <div className="relative shrink-0 size-[11.992px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 11.9915 11.9915">
        <g clipPath="url(#clip0_16_630)" id="Icon">
          <path d={svgPaths.p37e8f580} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M9.99295 1.49894V3.49753" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M10.9922 2.49824H8.99366" id="Vector_3" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M1.99859 8.49401V9.49331" id="Vector_4" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
          <path d="M2.49824 8.99366H1.49894" id="Vector_5" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.999295" />
        </g>
        <defs>
          <clipPath id="clip0_16_630">
            <rect fill="white" height="11.9915" width="11.9915" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text13() {
  return (
    <div className="h-[16.486px] relative shrink-0 w-[52.121px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-0 not-italic text-[11px] text-white top-[0.21px] tracking-[0.0645px]">Destaque</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="absolute bg-[#10b981] content-stretch flex gap-[5.986px] h-[28.459px] items-center left-[327.51px] pl-[9.99px] rounded-[40553800px] shadow-[0px_10px_15px_0px_rgba(0,0,0,0.1),0px_4px_6px_0px_rgba(0,0,0,0.1)] top-[11.99px] w-[90.078px]" data-name="Container">
      <Icon12 />
      <Text13 />
    </div>
  );
}

function Container28() {
  return (
    <div className="absolute bg-white border-[#e2e8f0] border-[1.209px] border-solid h-[323.847px] left-[452px] rounded-[20px] top-0 w-[431.998px]" data-name="Container">
      <Container29 />
      <Container34 />
      <Container35 />
      <Container36 />
      <Container37 />
      <Container39 />
    </div>
  );
}

function Heading5() {
  return (
    <div className="absolute h-[22px] left-0 top-[3.98px] w-[301.639px]" data-name="Heading 3">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[22px] left-0 not-italic text-[#0f172a] text-[15px] top-[-0.79px] tracking-[-0.5344px]">Dra. Maria Santos</p>
    </div>
  );
}

function Paragraph9() {
  return (
    <div className="absolute h-[17.997px] left-0 top-[27.97px] w-[301.639px]" data-name="Paragraph">
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#64748b] text-[13px] top-[0.21px] tracking-[-0.0762px]">Psicóloga Clínica</p>
    </div>
  );
}

function Icon13() {
  return (
    <div className="relative shrink-0 size-[13.993px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_585)" id="Icon">
          <path d={svgPaths.p159c2e80} fill="var(--fill-0, #FBBF24)" id="Vector" stroke="var(--stroke-0, #FBBF24)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_585">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text14() {
  return (
    <div className="h-[19.489px] relative shrink-0 w-[20.659px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-0 not-italic text-[#0f172a] text-[13px] top-[1.42px] tracking-[-0.0762px]">4.9</p>
      </div>
    </div>
  );
}

function Text15() {
  return (
    <div className="h-[17.978px] relative shrink-0 w-[29.799px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-0 not-italic text-[#64748b] text-[12px] top-[0.21px]">(156)</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="absolute content-stretch flex gap-[3.984px] h-[19.489px] items-center left-0 top-[53.95px] w-[301.639px]" data-name="Container">
      <Icon13 />
      <Text14 />
      <Text15 />
    </div>
  );
}

function Container42() {
  return (
    <div className="absolute h-[73.441px] left-[79.99px] top-0 w-[301.639px]" data-name="Container">
      <Heading5 />
      <Paragraph9 />
      <Container43 />
    </div>
  );
}

function ImageDraMariaSantos() {
  return (
    <div className="absolute left-0 rounded-[40553800px] shadow-[0px_0px_0px_4px_#f1f5f9,0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)] size-[63.999px] top-0" data-name="Image (Dra. Maria Santos)">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[40553800px]">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[40553800px]" />
        <img alt="" className="absolute max-w-none object-cover rounded-[40553800px] size-full" src={imgImageDraMariaSantos} />
      </div>
    </div>
  );
}

function Container45() {
  return <div className="absolute bg-[#10b981] border-[2.417px] border-solid border-white left-[47.99px] rounded-[40553800px] size-[19.998px] top-[47.98px]" data-name="Container" />;
}

function Container44() {
  return (
    <div className="absolute left-0 size-[63.999px] top-0" data-name="Container">
      <ImageDraMariaSantos />
      <Container45 />
    </div>
  );
}

function Container41() {
  return (
    <div className="absolute h-[73.441px] left-[23.98px] top-[23.98px] w-[381.633px]" data-name="Container">
      <Container42 />
      <Container44 />
    </div>
  );
}

function Text16() {
  return (
    <div className="bg-[#d1fae5] h-[28.459px] relative rounded-[40553800px] shrink-0 w-[144.843px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center px-[10px] py-[6px] relative size-full">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] not-italic relative shrink-0 text-[#10b981] text-[11px] tracking-[0.0645px]">10 anos de experiência</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="absolute content-stretch flex h-[28.459px] items-center left-[23.98px] top-[113.42px] w-[381.633px]" data-name="Container">
      <Text16 />
    </div>
  );
}

function Icon14() {
  return (
    <div className="absolute left-[11.99px] size-[13.993px] top-[7.97px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.9933 13.9933">
        <g clipPath="url(#clip0_16_600)" id="Icon">
          <path d={svgPaths.p2147dd00} id="Vector" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
          <path d={svgPaths.p26c53900} id="Vector_2" stroke="var(--stroke-0, #10B981)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.16611" />
        </g>
        <defs>
          <clipPath id="clip0_16_600">
            <rect fill="white" height="13.9933" width="13.9933" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container47() {
  return (
    <div className="absolute bg-[#f8fafc] h-[29.951px] left-[23.98px] rounded-[10px] top-[153.87px] w-[381.633px]" data-name="Container">
      <Icon14 />
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[18px] left-[31.97px] not-italic text-[#475569] text-[12px] top-[6.19px]">Belo Horizonte, MG</p>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-0 rounded-[12px] top-0 w-[43.188px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">TCC</p>
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute bg-[#ecfdf5] h-[24.455px] left-[49.17px] rounded-[12px] top-0 w-[113.703px]" data-name="Text">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[16.5px] left-[9.99px] not-italic text-[#10b981] text-[11px] top-[4.19px] tracking-[0.0645px]">Relacionamentos</p>
    </div>
  );
}

function Container48() {
  return (
    <div className="absolute h-[24.455px] left-[23.98px] top-[195.81px] w-[381.633px]" data-name="Container">
      <Text17 />
      <Text18 />
    </div>
  );
}

function Paragraph10() {
  return (
    <div className="h-[15.013px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[15px] left-0 not-italic text-[#64748b] text-[10px] top-[0.21px] tracking-[0.3672px] uppercase">A partir de</p>
    </div>
  );
}

function Paragraph11() {
  return (
    <div className="h-[26.986px] relative shrink-0 w-full" data-name="Paragraph">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[27px] left-0 not-italic text-[#0f172a] text-[18px] top-[0.42px] tracking-[-0.4395px]">R$ 170</p>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[43.982px] relative shrink-0 w-[66.397px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[1.983px] items-start relative size-full">
        <Paragraph10 />
        <Paragraph11 />
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="bg-[#10b981] h-[39.997px] relative rounded-[10px] shrink-0 w-[90.343px]" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[19.5px] left-[44.99px] not-italic text-[13px] text-center text-white top-[11.67px] tracking-[-0.0762px]">Ver Perfil</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="absolute content-stretch flex h-[61.185px] items-center justify-between left-[23.98px] pt-[1.209px] top-[236.26px] w-[381.633px]" data-name="Container">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[1.209px] inset-0 pointer-events-none" />
      <Container50 />
      <Button6 />
    </div>
  );
}

function Container40() {
  return (
    <div className="absolute bg-white border-[#e2e8f0] border-[1.209px] border-solid h-[323.847px] left-[903.99px] rounded-[20px] top-0 w-[432.017px]" data-name="Container">
      <Container41 />
      <Container46 />
      <Container47 />
      <Container48 />
      <Container49 />
    </div>
  );
}

function Container15() {
  return (
    <div className="h-[323.847px] relative shrink-0 w-full" data-name="Container">
      <Container16 />
      <Container28 />
      <Container40 />
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col gap-[15.995px] h-[367.848px] items-start relative shrink-0 w-full" data-name="Container">
      <Container13 />
      <Container15 />
    </div>
  );
}

function MainContent() {
  return (
    <div className="h-[1530.763px] relative shrink-0 w-[1336.009px]" data-name="Main Content">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[23.983px] items-start relative size-full">
        <Container />
        <Container4 />
        <Container11 />
        <Container12 />
      </div>
    </div>
  );
}

function Tq() {
  return (
    <div className="absolute bg-[#f9fafb] content-stretch flex h-[1594.743px] items-start left-0 pl-[141.028px] pt-[31.99px] top-0 w-[1530.083px]" data-name="TQ">
      <MainContent />
    </div>
  );
}

function Group() {
  return (
    <div className="col-1 h-[40.73px] ml-0 mt-0 relative row-1 w-[40px]" data-name="Group">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40.7297">
        <g id="Group">
          <path d={svgPaths.p1453aef0} fill="var(--fill-0, #C0F2BF)" id="Vector" />
          <g id="Vector_2" />
          <g id="Vector_3" />
          <path d={svgPaths.p363f7600} fill="var(--fill-0, #C0F2BF)" id="Vector_4" />
          <g id="Vector_5" />
          <path d={svgPaths.p6069000} fill="var(--fill-0, #C0F2BF)" id="Vector_6" />
          <path d={svgPaths.p9141cf0} fill="var(--fill-0, #C0F2BF)" id="Vector_7" />
          <path d={svgPaths.p3a41bc80} fill="var(--fill-0, #C0F2BF)" id="Vector_8" />
          <path d={svgPaths.p2a359700} fill="var(--fill-0, #C0F2BF)" id="Vector_9" />
          <path d={svgPaths.p2b017200} fill="var(--fill-0, #C0F2BF)" id="Vector_10" />
          <g id="Vector_11" />
          <path d={svgPaths.p2c7bc500} fill="var(--fill-0, #C0F2BF)" id="Vector_12" />
          <path d={svgPaths.p260e5d80} fill="var(--fill-0, #C0F2BF)" id="Vector_13" />
          <path d={svgPaths.p1cf109c0} fill="var(--fill-0, #C0F2BF)" id="Vector_14" />
          <g id="Vector_15" />
          <path d={svgPaths.p10202a00} fill="var(--fill-0, #C0F2BF)" id="Vector_16" />
          <g id="Vector_17" />
          <path d={svgPaths.p607d5a0} fill="var(--fill-0, #C0F2BF)" id="Vector_18" />
          <g id="Vector_19" />
          <path d={svgPaths.p1b3c8270} fill="var(--fill-0, #C0F2BF)" id="Vector_20" />
          <path d={svgPaths.p1e96c1c0} fill="var(--fill-0, #C0F2BF)" id="Vector_21" />
          <path d={svgPaths.p2cc72c00} fill="var(--fill-0, #C0F2BF)" id="Vector_22" />
          <path d={svgPaths.p2c2d6e00} fill="var(--fill-0, #C0F2BF)" id="Vector_23" />
          <g id="Vector_24" />
          <path d={svgPaths.pa62ad00} fill="var(--fill-0, #C0F2BF)" id="Vector_25" />
          <path d={svgPaths.p375b6b80} fill="var(--fill-0, #C0F2BF)" id="Vector_26" />
          <path d={svgPaths.p1388fc00} fill="var(--fill-0, #C0F2BF)" id="Vector_27" />
          <g id="Vector_28" />
          <path d={svgPaths.p18c23670} fill="var(--fill-0, #C0F2BF)" id="Vector_29" />
          <path d={svgPaths.p163477f0} fill="var(--fill-0, #C0F2BF)" id="Vector_30" />
          <path d={svgPaths.p128fd720} fill="var(--fill-0, #C0F2BF)" id="Vector_31" />
          <g id="Vector_32" />
          <g id="Vector_33" />
          <path d={svgPaths.p24125300} fill="var(--fill-0, #C0F2BF)" id="Vector_34" />
          <path d={svgPaths.p9f5e800} fill="var(--fill-0, #C0F2BF)" id="Vector_35" />
          <path d={svgPaths.p10b75900} fill="var(--fill-0, #424242)" id="Vector_36" />
          <path d={svgPaths.p612e900} fill="var(--fill-0, #424242)" id="Vector_37" />
          <path d={svgPaths.p1930eb00} fill="var(--fill-0, #424242)" id="Vector_38" />
          <path d={svgPaths.p2cb83a00} fill="var(--fill-0, #424242)" id="Vector_39" />
          <path d={svgPaths.p16f30a70} fill="var(--fill-0, #A5E3A3)" id="Vector_40" />
          <path d={svgPaths.p4c39600} fill="var(--fill-0, #A5E3A3)" id="Vector_41" />
          <path d={svgPaths.p3b05900} fill="var(--fill-0, #A5E3A3)" id="Vector_42" />
          <path d={svgPaths.p38d06600} fill="var(--fill-0, #A5E3A3)" id="Vector_43" />
          <path d={svgPaths.p1272bd00} fill="var(--fill-0, #A5E3A3)" id="Vector_44" />
          <path d={svgPaths.p380238f0} fill="var(--fill-0, #A5E3A3)" id="Vector_45" />
          <path d={svgPaths.pbabe280} fill="var(--fill-0, #A5E3A3)" id="Vector_46" />
          <g id="Vector_47" />
          <path d={svgPaths.pfd73a00} fill="var(--fill-0, #A5E3A3)" id="Vector_48" />
          <path d={svgPaths.paac0400} fill="var(--fill-0, #A5E3A3)" id="Vector_49" />
          <path d={svgPaths.p42e1c00} fill="var(--fill-0, #A5E3A3)" id="Vector_50" />
          <g id="Vector_51" />
          <path d={svgPaths.p2a7b6bc0} fill="var(--fill-0, #A5E3A3)" id="Vector_52" />
          <path d={svgPaths.p35b44480} fill="var(--fill-0, #A5E3A3)" id="Vector_53" />
          <g id="Vector_54" />
          <path d={svgPaths.p15fa6100} fill="var(--fill-0, #A5E3A3)" id="Vector_55" />
          <g id="Vector_56" />
          <path d={svgPaths.pee5600} fill="var(--fill-0, #A5E3A3)" id="Vector_57" />
          <path d={svgPaths.p23290600} fill="var(--fill-0, #A5E3A3)" id="Vector_58" />
          <g id="Vector_59" />
          <path d={svgPaths.p16d5fa00} fill="var(--fill-0, #A5E3A3)" id="Vector_60" />
          <path d={svgPaths.p231fac80} fill="var(--fill-0, #A5E3A3)" id="Vector_61" />
          <path d={svgPaths.p1fa3ef80} fill="var(--fill-0, #A5E3A3)" id="Vector_62" />
          <path d={svgPaths.p3ff40180} fill="var(--fill-0, #A5E3A3)" id="Vector_63" />
          <g id="Vector_64" />
          <g id="Vector_65" />
          <path d={svgPaths.p902a300} fill="var(--fill-0, #A5E3A3)" id="Vector_66" />
          <path d={svgPaths.p240a62f0} fill="var(--fill-0, #A5E3A3)" id="Vector_67" />
          <g id="Vector_68" />
          <g id="Vector_69" />
          <path d={svgPaths.pd701580} fill="var(--fill-0, #A5E3A3)" id="Vector_70" />
          <path d={svgPaths.p27a19f0} fill="var(--fill-0, #A5E3A3)" id="Vector_71" />
          <g id="Vector_72" />
          <g id="Vector_73" />
          <g id="Vector_74" />
          <g id="Vector_75" />
          <path d={svgPaths.p380c4400} fill="var(--fill-0, #A5E3A3)" id="Vector_76" />
          <g id="Vector_77" />
          <path d={svgPaths.p54cf300} fill="var(--fill-0, #A5E3A3)" id="Vector_78" />
          <path d={svgPaths.p504d200} fill="var(--fill-0, #A5E3A3)" id="Vector_79" />
          <path d={svgPaths.p37537f70} fill="var(--fill-0, #A5E3A3)" id="Vector_80" />
          <g id="Vector_81" />
          <g id="Vector_82" />
          <path d={svgPaths.p3dc31f00} fill="var(--fill-0, #A5E3A3)" id="Vector_83" />
          <path d={svgPaths.p27a67d40} fill="var(--fill-0, #A5E3A3)" id="Vector_84" />
          <path d={svgPaths.p87bd480} fill="var(--fill-0, #A5E3A3)" id="Vector_85" />
          <path d={svgPaths.p39a2f500} fill="var(--fill-0, #A5E3A3)" id="Vector_86" />
          <path d={svgPaths.p12c46980} fill="var(--fill-0, #A5E3A3)" id="Vector_87" />
          <path d={svgPaths.p2e69a000} fill="var(--fill-0, #A5E3A3)" id="Vector_88" />
          <path d={svgPaths.p139f42f0} fill="var(--fill-0, #A5E3A3)" id="Vector_89" />
          <path d={svgPaths.p315d6200} fill="var(--fill-0, #A5E3A3)" id="Vector_90" />
          <g id="Vector_91" />
          <path d={svgPaths.p38865a00} fill="var(--fill-0, #A5E3A3)" id="Vector_92" />
          <path d={svgPaths.pc5b0580} fill="var(--fill-0, #A5E3A3)" id="Vector_93" />
          <path d={svgPaths.pa04f3f0} fill="var(--fill-0, #A5E3A3)" id="Vector_94" />
          <path d={svgPaths.p368e6800} fill="var(--fill-0, #A5E3A3)" id="Vector_95" />
          <path d={svgPaths.p260c5000} fill="var(--fill-0, #A5E3A3)" id="Vector_96" />
          <path d={svgPaths.pa896ef0} fill="var(--fill-0, #A5E3A3)" id="Vector_97" />
          <path d={svgPaths.p3ee453c0} fill="var(--fill-0, #A5E3A3)" id="Vector_98" />
          <g id="Vector_99" />
          <g id="Vector_100" />
          <path d={svgPaths.p33455000} fill="var(--fill-0, #A5E3A3)" id="Vector_101" />
          <g id="Vector_102" />
          <path d={svgPaths.p12be5a00} fill="var(--fill-0, #A5E3A3)" id="Vector_103" />
          <path d={svgPaths.p17ce40c0} fill="var(--fill-0, #A5E3A3)" id="Vector_104" />
          <g id="Vector_105" />
          <g id="Vector_106" />
          <path d={svgPaths.p3d409c00} fill="var(--fill-0, #A5E3A3)" id="Vector_107" />
          <path d={svgPaths.p3547e8f2} fill="var(--fill-0, #A5E3A3)" id="Vector_108" />
          <path d={svgPaths.p4cf2e00} fill="var(--fill-0, #A5E3A3)" id="Vector_109" />
          <g id="Vector_110" />
          <path d={svgPaths.p25612200} fill="var(--fill-0, #A5E3A3)" id="Vector_111" />
          <g id="Vector_112" />
          <path d={svgPaths.p20a5f200} fill="var(--fill-0, #A5E3A3)" id="Vector_113" />
          <g id="Vector_114" />
          <path d={svgPaths.pf729c00} fill="var(--fill-0, #424242)" id="Vector_115" />
          <path d={svgPaths.p235b1300} fill="var(--fill-0, #424242)" id="Vector_116" />
          <path d={svgPaths.p347ad7c0} fill="var(--fill-0, #424242)" id="Vector_117" />
          <path d={svgPaths.p1d757c00} fill="var(--fill-0, #424242)" id="Vector_118" />
          <path d={svgPaths.pb0da500} fill="var(--fill-0, #82C780)" id="Vector_119" />
          <path d={svgPaths.p1216b480} fill="var(--fill-0, #82C780)" id="Vector_120" />
          <path d={svgPaths.pd0ea000} fill="var(--fill-0, #82C780)" id="Vector_121" />
          <path d={svgPaths.p16d527f0} fill="var(--fill-0, #82C780)" id="Vector_122" />
          <path d={svgPaths.p328ce680} fill="var(--fill-0, #82C780)" id="Vector_123" />
          <path d={svgPaths.p1aa9cd40} fill="var(--fill-0, #82C780)" id="Vector_124" />
          <path d={svgPaths.p1d77c80} fill="var(--fill-0, #82C780)" id="Vector_125" />
          <path d={svgPaths.p1a971680} fill="var(--fill-0, #82C780)" id="Vector_126" />
          <g id="Vector_127" />
          <g id="Vector_128" />
          <path d={svgPaths.pc7ebd00} fill="var(--fill-0, #82C780)" id="Vector_129" />
          <g id="Vector_130" />
          <path d={svgPaths.pe6df300} fill="var(--fill-0, #82C780)" id="Vector_131" />
          <path d={svgPaths.p2e98280} fill="var(--fill-0, #82C780)" id="Vector_132" />
          <g id="Vector_133" />
          <g id="Vector_134" />
          <g id="Vector_135" />
          <path d={svgPaths.p37ce4f00} fill="var(--fill-0, #82C780)" id="Vector_136" />
          <path d={svgPaths.pbd4cd7e} fill="var(--fill-0, #82C780)" id="Vector_137" />
          <path d={svgPaths.pc9b63f0} fill="var(--fill-0, #82C780)" id="Vector_138" />
          <path d={svgPaths.p20224100} fill="var(--fill-0, #82C780)" id="Vector_139" />
          <g id="Vector_140" />
          <path d={svgPaths.p3c0b1f00} fill="var(--fill-0, #82C780)" id="Vector_141" />
          <path d={svgPaths.p18f55800} fill="var(--fill-0, #82C780)" id="Vector_142" />
          <g id="Vector_143" />
          <path d={svgPaths.p29387a00} fill="var(--fill-0, #82C780)" id="Vector_144" />
          <g id="Vector_145" />
          <path d={svgPaths.p49f5000} fill="var(--fill-0, #82C780)" id="Vector_146" />
          <g id="Vector_147" />
          <g id="Vector_148" />
          <g id="Vector_149" />
          <path d={svgPaths.p23908d00} fill="var(--fill-0, #82C780)" id="Vector_150" />
          <g id="Vector_151" />
          <path d={svgPaths.p142aa00} fill="var(--fill-0, #82C780)" id="Vector_152" />
          <path d={svgPaths.p158533c0} fill="var(--fill-0, #82C780)" id="Vector_153" />
          <g id="Vector_154" />
          <path d={svgPaths.p11dc28f0} fill="var(--fill-0, #82C780)" id="Vector_155" />
          <path d={svgPaths.p20e5700} fill="var(--fill-0, #82C780)" id="Vector_156" />
          <path d={svgPaths.p2da8c500} fill="var(--fill-0, #82C780)" id="Vector_157" />
          <path d={svgPaths.p3f4a0000} fill="var(--fill-0, #70BC4A)" id="Vector_158" />
          <g id="Vector_159" />
          <g id="Vector_160" />
          <path d={svgPaths.p3e3739f0} fill="var(--fill-0, #8AC26F)" id="Vector_161" />
          <g id="Vector_162" />
          <g id="Vector_163" />
          <path d={svgPaths.p375c6f00} fill="var(--fill-0, #8AC26F)" id="Vector_164" />
          <path d={svgPaths.p33456500} fill="var(--fill-0, #8AC26F)" id="Vector_165" />
          <g id="Vector_166" />
          <path d={svgPaths.pee4a80} fill="var(--fill-0, #8AC26F)" id="Vector_167" />
          <path d={svgPaths.p1b133700} fill="var(--fill-0, #8AC26F)" id="Vector_168" />
          <g id="Vector_169" />
          <path d={svgPaths.p2c4a0080} fill="var(--fill-0, #8AC26F)" id="Vector_170" />
          <path d={svgPaths.p36021000} fill="var(--fill-0, #8AC26F)" id="Vector_171" />
          <g id="Vector_172" />
          <path d={svgPaths.p23074600} fill="var(--fill-0, #8AC26F)" id="Vector_173" />
          <path d={svgPaths.peaf6f00} fill="var(--fill-0, #8AC26F)" id="Vector_174" />
          <path d={svgPaths.p52b5a00} fill="var(--fill-0, #8AC26F)" id="Vector_175" />
          <path d={svgPaths.p1074d900} fill="var(--fill-0, #8AC26F)" id="Vector_176" />
          <g id="Vector_177" />
          <path d={svgPaths.p3abf5a80} fill="var(--fill-0, #8AC26F)" id="Vector_178" />
          <path d={svgPaths.pc9f3400} fill="var(--fill-0, #8AC26F)" id="Vector_179" />
          <path d={svgPaths.p26db4300} fill="var(--fill-0, #8AC26F)" id="Vector_180" />
          <path d={svgPaths.p3337d2c0} fill="var(--fill-0, #8AC26F)" id="Vector_181" />
          <path d={svgPaths.p4399f00} fill="var(--fill-0, #8AC26F)" id="Vector_182" />
          <path d={svgPaths.p2f8d6900} fill="var(--fill-0, #8AC26F)" id="Vector_183" />
          <g id="Vector_184" />
          <path d={svgPaths.pf096900} fill="var(--fill-0, #8AC26F)" id="Vector_185" />
          <path d={svgPaths.pf187570} fill="var(--fill-0, #8AC26F)" id="Vector_186" />
          <path d={svgPaths.p249bd700} fill="var(--fill-0, #8AC26F)" id="Vector_187" />
          <g id="Vector_188" />
          <path d={svgPaths.p3c627800} fill="var(--fill-0, #8AC26F)" id="Vector_189" />
          <path d={svgPaths.p5fb5fc0} fill="var(--fill-0, #8AC26F)" id="Vector_190" />
          <path d={svgPaths.p3eed0400} fill="var(--fill-0, #8AC26F)" id="Vector_191" />
          <path d={svgPaths.p2e8f66e0} fill="var(--fill-0, #8AC26F)" id="Vector_192" />
          <path d={svgPaths.p356c1300} fill="var(--fill-0, #424242)" id="Vector_193" />
          <path d={svgPaths.p29639500} fill="var(--fill-0, #424242)" id="Vector_194" />
          <path d={svgPaths.p7702840} fill="var(--fill-0, #424242)" id="Vector_195" />
          <path d={svgPaths.p2ed1a540} fill="var(--fill-0, #424242)" id="Vector_196" />
          <path d={svgPaths.p349f7c80} fill="var(--fill-0, #70BC4A)" id="Vector_197" />
          <path d={svgPaths.p8918a00} fill="var(--fill-0, #70BC4A)" id="Vector_198" />
          <path d={svgPaths.p69e3800} fill="var(--fill-0, #70BC4A)" id="Vector_199" />
          <path d={svgPaths.p6782500} fill="var(--fill-0, #70BC4A)" id="Vector_200" />
          <path d={svgPaths.p18126ff0} fill="var(--fill-0, #70BC4A)" id="Vector_201" />
          <path d={svgPaths.p2e024000} fill="var(--fill-0, #70BC4A)" id="Vector_202" />
          <g id="Vector_203" />
          <path d={svgPaths.p16eca900} fill="var(--fill-0, #70BC4A)" id="Vector_204" />
          <path d={svgPaths.p44b400} fill="var(--fill-0, #70BC4A)" id="Vector_205" />
          <g id="Vector_206" />
          <path d={svgPaths.p3f1ffbc0} fill="var(--fill-0, #70BC4A)" id="Vector_207" />
          <path d={svgPaths.peacec00} fill="var(--fill-0, #70BC4A)" id="Vector_208" />
          <path d={svgPaths.p748f800} fill="var(--fill-0, #70BC4A)" id="Vector_209" />
          <path d={svgPaths.p1e98b900} fill="var(--fill-0, #70BC4A)" id="Vector_210" />
          <path d={svgPaths.p157a1a00} fill="var(--fill-0, #70BC4A)" id="Vector_211" />
          <g id="Vector_212" />
          <path d={svgPaths.p2adcc200} fill="var(--fill-0, #70BC4A)" id="Vector_213" />
          <g id="Vector_214" />
          <g id="Vector_215" />
          <path d={svgPaths.p27d1e000} fill="var(--fill-0, #70BC4A)" id="Vector_216" />
          <g id="Vector_217" />
          <g id="Vector_218" />
          <g id="Vector_219" />
          <g id="Vector_220" />
          <path d={svgPaths.p29604800} fill="var(--fill-0, #70BC4A)" id="Vector_221" />
          <g id="Vector_222" />
          <path d={svgPaths.p148d500} fill="var(--fill-0, #70BC4A)" id="Vector_223" />
          <path d={svgPaths.p35afdd80} fill="var(--fill-0, #70BC4A)" id="Vector_224" />
          <path d={svgPaths.pd333ff0} fill="var(--fill-0, #70BC4A)" id="Vector_225" />
          <path d={svgPaths.p2abe2b80} fill="var(--fill-0, #70BC4A)" id="Vector_226" />
          <path d={svgPaths.p12b93080} fill="var(--fill-0, #70BC4A)" id="Vector_227" />
          <g id="Vector_228" />
          <path d={svgPaths.p33893f00} fill="var(--fill-0, #70BC4A)" id="Vector_229" />
          <g id="Vector_230" />
          <g id="Vector_231" />
          <path d={svgPaths.pfc02d00} fill="var(--fill-0, #70BC4A)" id="Vector_232" />
          <g id="Vector_233" />
          <path d={svgPaths.p1049f900} fill="var(--fill-0, #70BC4A)" id="Vector_234" />
          <path d={svgPaths.p2d7f2b00} fill="var(--fill-0, #5DAB35)" id="Vector_235" />
          <path d={svgPaths.p1889f800} fill="var(--fill-0, #97D479)" id="Vector_236" />
          <g id="Vector_237" />
          <path d={svgPaths.pf78d500} fill="var(--fill-0, #97D479)" id="Vector_238" />
          <path d={svgPaths.pb40cc00} fill="var(--fill-0, #97D479)" id="Vector_239" />
          <path d={svgPaths.p10b75780} fill="var(--fill-0, #97D479)" id="Vector_240" />
          <path d={svgPaths.p316a2400} fill="var(--fill-0, #97D479)" id="Vector_241" />
          <path d={svgPaths.p3e28a380} fill="var(--fill-0, #97D479)" id="Vector_242" />
          <g id="Vector_243" />
          <path d={svgPaths.p2863fc80} fill="var(--fill-0, #97D479)" id="Vector_244" />
          <g id="Vector_245" />
          <g id="Vector_246" />
          <path d={svgPaths.p23226600} fill="var(--fill-0, #97D479)" id="Vector_247" />
          <path d={svgPaths.p314f2100} fill="var(--fill-0, #97D479)" id="Vector_248" />
          <g id="Vector_249" />
          <g id="Vector_250" />
          <g id="Vector_251" />
          <g id="Vector_252" />
          <path d={svgPaths.p1a772c00} fill="var(--fill-0, #97D479)" id="Vector_253" />
          <path d={svgPaths.p2ccb6700} fill="var(--fill-0, #97D479)" id="Vector_254" />
          <path d={svgPaths.p1e711400} fill="var(--fill-0, #97D479)" id="Vector_255" />
          <path d={svgPaths.p1d8efe00} fill="var(--fill-0, #97D479)" id="Vector_256" />
          <path d={svgPaths.p38ce5a00} fill="var(--fill-0, #97D479)" id="Vector_257" />
          <g id="Vector_258" />
          <g id="Vector_259" />
          <path d={svgPaths.p2d120d80} fill="var(--fill-0, #97D479)" id="Vector_260" />
          <path d={svgPaths.p3e90aa40} fill="var(--fill-0, #88D162)" id="Vector_261" />
          <path d={svgPaths.p2b350d00} fill="var(--fill-0, #97D479)" id="Vector_262" />
          <path d={svgPaths.p1303d000} fill="var(--fill-0, #97D479)" id="Vector_263" />
          <path d={svgPaths.p1a095800} fill="var(--fill-0, #97D479)" id="Vector_264" />
          <path d={svgPaths.pbe1aa00} fill="var(--fill-0, #97D479)" id="Vector_265" />
          <path d={svgPaths.p3be551f0} fill="var(--fill-0, #97D479)" id="Vector_266" />
          <path d={svgPaths.p37f4b400} fill="var(--fill-0, #97D479)" id="Vector_267" />
          <g id="Vector_268" />
          <path d={svgPaths.p11cd1080} fill="var(--fill-0, #97D479)" id="Vector_269" />
          <g id="Vector_270" />
          <path d={svgPaths.p2c6c2000} fill="var(--fill-0, #424242)" id="Vector_271" />
          <path d={svgPaths.p15be7b80} fill="var(--fill-0, #424242)" id="Vector_272" />
          <path d={svgPaths.pbf4300} fill="var(--fill-0, #424242)" id="Vector_273" />
          <path d={svgPaths.p3ff36070} fill="var(--fill-0, #424242)" id="Vector_274" />
          <path d={svgPaths.p20d00480} fill="var(--fill-0, #8AC26F)" id="Vector_275" />
          <path d={svgPaths.p23508b00} fill="var(--fill-0, #8AC26F)" id="Vector_276" />
          <path d={svgPaths.pc092200} fill="var(--fill-0, #8AC26F)" id="Vector_277" />
          <path d={svgPaths.pd80a80} fill="var(--fill-0, #8AC26F)" id="Vector_278" />
          <path d={svgPaths.p3f59fc00} fill="var(--fill-0, #8AC26F)" id="Vector_279" />
          <path d={svgPaths.p34bd2c00} fill="var(--fill-0, #8AC26F)" id="Vector_280" />
          <path d={svgPaths.p8d1c880} fill="var(--fill-0, #8AC26F)" id="Vector_281" />
          <g id="Vector_282" />
          <path d={svgPaths.pdccac00} fill="var(--fill-0, #8AC26F)" id="Vector_283" />
          <path d={svgPaths.p3c7f5c00} fill="var(--fill-0, #8AC26F)" id="Vector_284" />
          <path d={svgPaths.pd308400} fill="var(--fill-0, #8AC26F)" id="Vector_285" />
          <g id="Vector_286" />
          <path d={svgPaths.p45a1100} fill="var(--fill-0, #8AC26F)" id="Vector_287" />
          <g id="Vector_288" />
          <path d={svgPaths.p149b6e80} fill="var(--fill-0, #8AC26F)" id="Vector_289" />
          <path d={svgPaths.p3db5e880} fill="var(--fill-0, #8AC26F)" id="Vector_290" />
          <g id="Vector_291" />
          <path d={svgPaths.p3382b880} fill="var(--fill-0, #8AC26F)" id="Vector_292" />
          <g id="Vector_293" />
          <path d={svgPaths.p2ebd4b00} fill="var(--fill-0, #8AC26F)" id="Vector_294" />
          <g id="Vector_295" />
          <path d={svgPaths.p21ff8300} fill="var(--fill-0, #8AC26F)" id="Vector_296" />
          <path d={svgPaths.p5397e80} fill="var(--fill-0, #8AC26F)" id="Vector_297" />
          <path d={svgPaths.pae4ac80} fill="var(--fill-0, #8AC26F)" id="Vector_298" />
          <path d={svgPaths.p343f2280} fill="var(--fill-0, #8AC26F)" id="Vector_299" />
          <g id="Vector_300" />
          <g id="Vector_301" />
          <g id="Vector_302" />
          <path d={svgPaths.p2f5f0980} fill="var(--fill-0, #8AC26F)" id="Vector_303" />
          <path d={svgPaths.p297de980} fill="var(--fill-0, #8AC26F)" id="Vector_304" />
          <path d={svgPaths.p1325d700} fill="var(--fill-0, #8AC26F)" id="Vector_305" />
          <path d={svgPaths.p3649a700} fill="var(--fill-0, #8AC26F)" id="Vector_306" />
          <g id="Vector_307" />
          <path d={svgPaths.p1c204c80} fill="var(--fill-0, #8AC26F)" id="Vector_308" />
          <g id="Vector_309" />
          <g id="Vector_310" />
          <path d={svgPaths.p20156200} fill="var(--fill-0, #8AC26F)" id="Vector_311" />
          <g id="Vector_312" />
          <g id="Vector_313" />
          <path d={svgPaths.p18c81500} fill="var(--fill-0, #70BC4A)" id="Vector_314" />
        </g>
      </svg>
    </div>
  );
}

function Layer() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Layer 1">
      <Group />
    </div>
  );
}

function Container51() {
  return <div className="absolute bg-[rgba(255,255,255,0.1)] h-[55.992px] left-0 rounded-[16px] top-0 w-[62.79px]" data-name="Container" />;
}

function Icon15() {
  return (
    <div className="absolute left-[21.4px] size-[19.998px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g id="Icon">
          <path d={svgPaths.p1c8d6c60} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p131bb700} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
      </svg>
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute h-[10.991px] left-[15.71px] top-[34.48px] w-[31.367px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[11px] left-[16px] not-italic text-[11px] text-center text-white top-[-0.21px] tracking-[0.0645px]">Home</p>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-[#10b981] h-[55.992px] relative rounded-[16px] shadow-[0px_10px_15px_0px_rgba(16,185,129,0.25),0px_4px_6px_0px_rgba(16,185,129,0.25)] shrink-0 w-[62.79px]" data-name="Button">
      <Container51 />
      <Icon15 />
      <Text19 />
    </div>
  );
}

function Icon16() {
  return (
    <div className="absolute left-[21.4px] size-[19.998px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g id="Icon">
          <path d={svgPaths.p2fb4fe80} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p31189500} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
      </svg>
    </div>
  );
}

function Text20() {
  return (
    <div className="absolute h-[10.991px] left-[12.84px] top-[34.48px] w-[37.108px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[11px] left-[19.5px] not-italic text-[#6a7282] text-[11px] text-center top-[-0.21px] tracking-[0.0645px]">Buscar</p>
    </div>
  );
}

function Button8() {
  return (
    <div className="h-[55.992px] relative rounded-[16px] shrink-0 w-[62.79px]" data-name="Button">
      <Icon16 />
      <Text20 />
    </div>
  );
}

function Icon17() {
  return (
    <div className="absolute left-[21.4px] size-[19.998px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g clipPath="url(#clip0_16_571)" id="Icon">
          <path d="M6.66617 1.66654V4.99962" id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M13.3323 1.66654V4.99962" id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p1264a1c0} id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M2.49981 8.33271H17.4987" id="Vector_4" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
        <defs>
          <clipPath id="clip0_16_571">
            <rect fill="white" height="19.9985" width="19.9985" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute h-[10.991px] left-[4.66px] top-[34.48px] w-[53.462px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[11px] left-[27px] not-italic text-[#6a7282] text-[11px] text-center top-[-0.21px] tracking-[0.0645px]">Consultas</p>
    </div>
  );
}

function Button9() {
  return (
    <div className="h-[55.992px] relative rounded-[16px] shrink-0 w-[62.79px]" data-name="Button">
      <Icon17 />
      <Text21 />
    </div>
  );
}

function Icon18() {
  return (
    <div className="absolute left-[21.4px] size-[19.998px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g clipPath="url(#clip0_16_608)" id="Icon">
          <path d={svgPaths.p1311b500} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p13f5ba00} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
        <defs>
          <clipPath id="clip0_16_608">
            <rect fill="white" height="19.9985" width="19.9985" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text22() {
  return (
    <div className="absolute h-[10.991px] left-[9.08px] top-[34.48px] w-[44.624px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[11px] left-[22.5px] not-italic text-[#6a7282] text-[11px] text-center top-[-0.21px] tracking-[0.0645px]">Sessões</p>
    </div>
  );
}

function Button10() {
  return (
    <div className="h-[55.992px] relative rounded-[16px] shrink-0 w-[62.79px]" data-name="Button">
      <Icon18 />
      <Text22 />
    </div>
  );
}

function Icon19() {
  return (
    <div className="absolute left-[21.4px] size-[19.998px] top-[10.5px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g clipPath="url(#clip0_16_623)" id="Icon">
          <path d={svgPaths.pc3d0400} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p14063670} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
        <defs>
          <clipPath id="clip0_16_623">
            <rect fill="white" height="19.9985" width="19.9985" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute h-[10.991px] left-[9.08px] top-[34.48px] w-[44.624px]" data-name="Text">
      <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[11px] left-[22.5px] not-italic text-[#6a7282] text-[11px] text-center top-[-0.21px] tracking-[0.0645px]">Settings</p>
    </div>
  );
}

function Button11() {
  return (
    <div className="h-[55.992px] relative rounded-[16px] shrink-0 w-[62.79px]" data-name="Button">
      <Icon19 />
      <Text23 />
    </div>
  );
}

function Navigation() {
  return (
    <div className="relative shrink-0 w-full" data-name="Navigation">
      <div className="content-stretch flex flex-col gap-[24px] items-start px-[12px] relative w-full">
        <Button7 />
        <Button8 />
        <Button9 />
        <Button10 />
        <Button11 />
      </div>
    </div>
  );
}

function Icon20() {
  return (
    <div className="relative shrink-0 size-[19.998px]" data-name="Icon">
      <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 19.9985 19.9985">
        <g id="Icon">
          <path d={svgPaths.pc9bfc00} id="Vector" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d={svgPaths.p1684b500} id="Vector_2" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
          <path d="M17.4987 9.99925H7.49944" id="Vector_3" stroke="var(--stroke-0, #6A7282)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.66654" />
        </g>
      </svg>
    </div>
  );
}

function Text24() {
  return (
    <div className="h-[10.991px] relative shrink-0 w-[37.278px]" data-name="Text">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <p className="-translate-x-1/2 absolute font-['Inter:Medium',sans-serif] font-medium leading-[11px] left-[19px] not-italic text-[#6a7282] text-[11px] text-center top-[-0.21px] tracking-[0.0645px]">Logout</p>
      </div>
    </div>
  );
}

function Button12() {
  return (
    <div className="content-stretch flex flex-col gap-[3.985px] h-[55.992px] items-center justify-center pb-[0.019px] relative rounded-[16px] shrink-0 w-full" data-name="Button">
      <Icon20 />
      <Text24 />
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[119.972px] relative shrink-0 w-full" data-name="Container">
      <div className="content-stretch flex flex-col items-start px-[11.992px] relative size-full">
        <Button12 />
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div className="absolute bg-[rgba(255,255,255,0.8)] content-stretch flex flex-col h-[938px] items-center justify-between left-[17px] py-[24px] rounded-[24px] top-[32px] w-[88px]" data-name="Sidebar">
      <div aria-hidden="true" className="absolute border-[rgba(229,231,235,0.5)] border-r-[1.209px] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_3px_0px_rgba(0,0,0,0.1),0px_1px_2px_0px_rgba(0,0,0,0.1)]" />
      <Layer />
      <Navigation />
      <Container52 />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white relative size-full" data-name="Home">
      <Tq />
      <Sidebar />
    </div>
  );
}