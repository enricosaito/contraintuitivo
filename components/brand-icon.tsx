import { cn } from "@/lib/utils"

/**
 * O símbolo do Contraintuitivo: um A e o mesmo A de ponta-cabeça.
 *
 * O nome tem um A e um V, e na "against", a primeira fonte do nome, o V é quase
 * o A girado 180°. Quase: a voluta e uma serifa mudam. Aqui o segundo é o
 * próprio A, girado, para que o desenho seja igual visto de cabeça para baixo.
 *
 * O contorno saiu dessa fonte. O `strokeWidth` engrossa os fios
 * finos, que a 20px sumiam; ele conta na unidade do viewBox, então acompanha
 * o tamanho. Pintado em `currentColor`, segue a cor do texto em volta.
 *
 * O viewBox é o recorte da tinta, e mais largo que alto (1.44:1): dê a altura
 * por classe e deixe a largura em `w-auto`.
 */
function BrandIcon({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 1282 891"
      aria-hidden="true"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="22"
      className={cn("h-7 w-auto", className)}
      {...props}
    >
      <path d="M20 871C52 868 74 867 99 867C118 867 138 868 167 871L167 863C138 854 122 843 117 828C113 813 111 801 111 792C111 779 113 765 119 750C132 715 165 635 200 544C203 544 207 544 210 544C285 544 326 614 362 701C374 730 388 757 404 782C435 832 475 871 542 871C598 867 638 866 677 866C716 866 754 867 806 871L806 863C779 854 755 832 724 761L405 20L397 20C397 21 397 21 396 22C388 45 316 230 244 408C203 513 156 631 104 760C83 808 59 842 20 863ZM246 430C287 328 324 231 340 193C388 305 391 313 576 742C576 743 578 747 579 749C590 777 592 796 592 807C592 824 586 860 542 860C444 860 405 769 370 692C345 636 319 580 275 551C255 539 233 533 209 533C208 533 206 533 205 533C218 499 232 465 246 430Z" />
      <path d="M1262 20C1230 23 1208 24 1183 24C1164 24 1144 23 1115 20L1115 28C1144 37 1160 48 1165 63C1169 78 1171 90 1171 99C1171 112 1169 126 1163 141C1150 176 1117 256 1082 347C1079 347 1075 347 1072 347C997 347 956 277 920 190C908 161 894 134 878 109C847 59 807 20 740 20C684 24 644 25 605 25C566 25 528 24 476 20L476 28C503 37 527 59 558 130L877 871L885 871C885 870 885 870 886 869C894 846 966 661 1038 483C1079 378 1126 260 1178 131C1199 83 1223 49 1262 28ZM1036 461C995 563 958 660 942 698C894 586 891 578 706 149C706 148 704 144 703 142C692 114 690 95 690 84C690 67 696 31 740 31C838 31 877 122 912 199C937 255 963 311 1007 340C1027 352 1049 358 1073 358C1074 358 1076 358 1077 358C1064 392 1050 426 1036 461Z" />
    </svg>
  )
}

export { BrandIcon }
